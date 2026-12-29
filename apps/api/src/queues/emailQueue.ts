import { Queue } from "bullmq";
import { getRedisClient } from "../config/redis";
import { LogEventsKey, QueueNames } from "../constants/application";
import { EmailJobData } from "../utils/emailTemplates";
import logger from "../config/logger";

// const emailQueue = (async () => {
//   const redis = await getRedisClient();
//   const emailQueue =  new Queue(QueueNames.EMAIL_QUEUE, {
//     connection: redis,
//   });
//   logger.info(LogEventsKey.QUEUE_STARTED, {
//     meta: {
//       name: QueueNames.EMAIL_QUEUE,
//       message: `${QueueNames.EMAIL_QUEUE} Started`,
//     },
//   });
//   return emailQueue;
// })();

// Singleton email Queue Instance
let emailQueue: Queue | null = null;

/**
 * Initializes and starts the email queue.
 * Ensures only a single instance of the queue is created.
 */
export async function startEmailQueue(): Promise<Queue> {
  if (emailQueue) return emailQueue; // Return existing instance
  try {
    const redis = await getRedisClient();
    emailQueue = new Queue(QueueNames.EMAIL_QUEUE, {
      connection: redis,
      defaultJobOptions: {
        removeOnComplete: {
          age: 3600, // Keep completed jobs for up to 1 hour
          count: 100, // Keep up to 100 completed jobs
        },
        removeOnFail: {
          age: 24 * 3600, // Keep failed jobs for up to 24 hours
        },
        attempts: 3, // Retry failed jobs up to 3 times
        backoff: {
          type: "exponential", // Exponential backoff for retries
          delay: 1000, // Initial delay of 1 second
        },
      },
    });

    logger.info(LogEventsKey.QUEUE_STARTED, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        message: `🚀 ${QueueNames.EMAIL_QUEUE} started successfully.`,
      },
    });

    return emailQueue;
  } catch (error) {
    logger.error(LogEventsKey.QUEUE_FAILED_TO_START, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        error: error instanceof Error ? error.message : error,
      },
    });
    throw new Error(`Failed to start email queue: ${error}`);
  }
}

/**
 * Adds a job to the email queue.
 * Ensures the queue is started before adding jobs.
 */
export async function addEmailQueue(data: EmailJobData): Promise<void> {
  if (!emailQueue) await startEmailQueue();
  try {
    await emailQueue!.add(data.type, data);

    logger.info(LogEventsKey.JOB_QUEUED, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        type: data.type,
        data: data.data,
        message: "📤 Email job added successfully.",
      },
    });
  } catch (error) {
    logger.error(LogEventsKey.JOB_QUEUED_FAILED, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        type: data.type,
        data: data.data,
        error,
      },
    });
    throw new Error(`Failed to add email job: ${error}`);
  }
}

/**
 * Closes the email queue safely.
 * Ensures that it only attempts to close an active queue.
 */
export async function closeEmailQueue(): Promise<void> {
  if (!emailQueue) return; // No active queue to close

  try {
    await emailQueue.close();
    emailQueue = null;

    logger.info(LogEventsKey.QUEUE_CLOSED, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        message: "✅ Email queue closed gracefully.",
      },
    });
  } catch (error) {
    logger.error(LogEventsKey.QUEUE_ERROR, {
      meta: {
        queue: QueueNames.EMAIL_QUEUE,
        error,
      },
    });
    throw new Error(`Failed to close email queue: ${error}`);
  }
}
