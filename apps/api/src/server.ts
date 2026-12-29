import "dotenv/config";
import app from "./app";
import logger from "./config/logger";
import { LogEventsKey } from "./constants/application";
import config from "./config/config";
import { connectDB, disconnectDB } from "./config/db";
import { connectRedis, disconnectRedis } from "./config/redis";
import { closeEmailQueue, startEmailQueue } from "./queues/emailQueue";
import { Server } from "http";
import { closeEmailWorker, startEmailWorker } from "./queues/emailWorker";

let server: Server;

async function startServer() {
  try {
    logger.info("🚀 Application is initializing...");

    await connectDB(); // Ensure MongoDB is connected
    await connectRedis(); // Ensure Redis is connected
    await startEmailWorker(); // Ensure Email Worker is started
    await startEmailQueue(); // Ensure Email queue is started

    server = app.listen(config.PORT, () => {
      logger.info(LogEventsKey.SERVER_STARTED, {
        meta: {
          PORT: config.PORT,
          SERVER: config.SERVER_URL,
          MESSAGE: `✅ Server running on port ${config.PORT}`,
          API_DOCS: config.API_DOCS
            ? `http://localhost:${config.PORT}/api/docs`
            : "off (API_DOCS=true turns them on)",
        },
      });
    });
  } catch (error) {
    logger.error(LogEventsKey.SERVER_FAILED_TO_START, {
      meta: { error },
    });
    process.exit(1);
  }
}

// Graceful Shutdown Handler
export const gracefulShutdown = async (signal: string) => {
  try {
    logger.warn(LogEventsKey.PROCESS_SIGNAL_RECEIVED, {
      meta: { signal, message: `⚠️ Received ${signal}. Shutting down...` },
    });

    // Stop Express Server First
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server.close((err: Error | undefined) => {
          if (err) {
            logger.error(LogEventsKey.SERVER_SHUTDOWN, {
              meta: {
                message: "❌ Failed to close HTTP (Express) Server",
                error: err,
              },
            });
            reject(err);
          } else {
            logger.info(LogEventsKey.SERVER_SHUTDOWN, {
              meta: { message: "🛑 HTTP (Express) Server closed." },
            });
            resolve();
          }
        });
      });
    } else {
      logger.warn(LogEventsKey.SERVER_SHUTDOWN, {
        meta: { message: "⚠️ Server was not running." },
      });
    }

    // Close Email Queue
    await closeEmailQueue().catch((error) =>
      logger.error(LogEventsKey.SERVER_ERROR, {
        meta: { message: "❌ Failed to close Email Queue", error },
      }),
    );

    // Close Email Worker
    await closeEmailWorker().catch((error) =>
      logger.error(LogEventsKey.SERVER_ERROR, {
        meta: { message: "❌ Failed to close Email Queue", error },
      }),
    );

    // Close Redis
    await disconnectRedis().catch((error) =>
      logger.error(LogEventsKey.SERVER_ERROR, {
        meta: { message: "❌ Failed to close Redis", error },
      }),
    );

    // Close Database
    await disconnectDB().catch((error) =>
      logger.error(LogEventsKey.SERVER_ERROR, {
        meta: { message: "❌ Failed to close MongoDB", error },
      }),
    );

    logger.info(LogEventsKey.SERVER_SHUTDOWN, {
      meta: { message: "✅ Application shutdown gracefully." },
    });
    process.exit(0);
  } catch (error) {
    logger.error(LogEventsKey.SERVER_ERROR, {
      meta: { message: "❌ Graceful shutdown failed", error },
    });
    process.exit(1);
  }
};

// Handle termination signals
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  logger.fatal(LogEventsKey.PROCESS_UNCAUGHT_EXCEPTION, {
    meta: {
      message: "❌ Uncaught Exception",
      error: error.message,
      stack: error.stack,
    },
  });

  process.exit(1); // Exit the process to avoid undefined behavior
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  logger.fatal(LogEventsKey.PROCESS_UNHANDLED_REJECTION, {
    meta: { message: "❌ Unhandled Promise Rejection", reason, promise },
  });

  process.exit(1); // Exit the process to prevent undefined behavior
});

// Handle process warnings (like deprecation warnings)
process.on("warning", (warning) => {
  logger.warn(LogEventsKey.PROCESS_WARNING, {
    meta: { message: "⚠️ Process Warning", warning },
  });
});

startServer();
