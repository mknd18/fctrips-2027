import { Worker, Job } from "bullmq";
import { getRedisClient } from "../config/redis";
import { LogEventsKey, QueueNames } from "../constants/application";
import logger from "../config/logger";
import { EmailJobData, generateEmailTemplate } from "../utils/emailTemplates";
import sendMail from "../services/email.service";

let worker: Worker | null = null;

/**
 * Processes email jobs from the queue.
 */
async function processEmailJob(job: Job) {
  const { type, data } = job.data as EmailJobData;

  logger.info(LogEventsKey.JOB_PROCESSING_STARTED, {
    meta: {
      jobID: job.id,
      queueName: QueueNames.EMAIL_QUEUE,
      emailType: type,
      data: job.data.data,
      message: `Processing email job id ${job.id}`,
    },
  });

  try {
    const emailContent = generateEmailTemplate(job.data);
    const { to, subject, html, text, senderName } = emailContent;

    // Send the email
    await sendMail(to, subject, text, html, senderName.toUpperCase());

    // Update job status in MongoDB (Uncomment if needed)
    // await JobModel.findByIdAndUpdate(job.data.jobId, { status: "completed" });

    logger.info(LogEventsKey.JOB_PROCESSING_COMPLETED, {
      meta: {
        jobID: job.id,
        queueName: QueueNames.EMAIL_QUEUE,
        emailType: type,
        data,
        message: `✅ Job ${job.id} has been completed`,
      },
    });
  } catch (error) {
    logger.error(LogEventsKey.JOB_PROCESSING_FAILED, {
      meta: {
        jobID: job.id,
        queueName: QueueNames.EMAIL_QUEUE,
        error,
      },
    });

    throw error; // Ensures job is retried based on the retry strategy
  }
}

/**
 * Starts the email queue worker.
 */
async function startEmailWorker() {
  if (worker) {
    logger.warn(LogEventsKey.JOB_WORKER_ALREADY_RUNNING, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        message: "⚠️ Email worker is already running.",
      },
    });
    return;
  }

  const redis = await getRedisClient(); // Pass Redis client directly

  worker = new Worker(QueueNames.EMAIL_QUEUE, processEmailJob, {
    connection: redis,
    concurrency: 5, // Process up to 5 jobs in parallel
  });

  worker.on("completed", (job) => {
    logger.info(LogEventsKey.JOB_PROCESSING_COMPLETED, {
      meta: {
        jobID: job.id,
        queueName: QueueNames.EMAIL_QUEUE,
        message: `✅ Job ${job.id} successfully completed.`,
      },
    });
  });

  worker.on("failed", (job, error) => {
    logger.error(LogEventsKey.JOB_PROCESSING_FAILED, {
      meta: {
        jobID: job?.id,
        queueName: QueueNames.EMAIL_QUEUE,
        error: error.message,
      },
    });
  });

  worker.on("error", (error) => {
    logger.error(LogEventsKey.JOB_PROCESSING_ERROR, { meta: { error } });
  });

  logger.info(LogEventsKey.JOB_WORKER_STARTED, {
    meta: {
      queue: QueueNames.EMAIL_QUEUE,
      message: "🚀 Email worker started.",
    },
  });
}

/**
 * Gracefully shuts down the email worker.
 */
export async function closeEmailWorker(): Promise<void> {
  if (!worker) {
    logger.warn(LogEventsKey.JOB_WORKER_NOT_RUNNING, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        message: "⚠️ Email worker is not running.",
      },
    });
    return;
  }

  try {
    logger.info(LogEventsKey.JOB_WORKER_DISCONNECTING, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        message: "🟠 Shutting down email worker...",
      },
    });

    await worker.close();
    worker.removeAllListeners();
    worker = null;

    logger.info(LogEventsKey.JOB_WORKER_SHUTDOWN, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        message: "🛑 Email worker shutdown complete.",
      },
    });
  } catch (error) {
    logger.error(LogEventsKey.JOB_WORKER_ERROR, {
      meta: { queue: QueueNames.EMAIL_QUEUE, error },
    });
    throw new Error(`Failed to close email worker: ${error}`);
  }
}

export { startEmailWorker };
