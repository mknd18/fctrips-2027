import { Redis } from "ioredis";
import config from "./config";
import logger from "./logger";
import { ApplicationEnvironment, LogEventsKey } from "../constants/application";

// Singleton Redis Client Instance
export let redisClient: Redis | null = null;

// Redis Connection Function
export async function connectRedis(): Promise<Redis> {
  if (redisClient) return redisClient; // Return existing instance

  try {
    const REDIS_PORT = config.REDIS_PORT;
    const REDIS_HOST = config.REDIS_HOST;
    const REDIS_PASSWORD = config.REDIS_PASSWORD;
    const REDIS_DB = config.REDIS_DB || 0;

    // Create Redis Client
    redisClient = await new Redis({
      host: REDIS_HOST,
      port: REDIS_PORT,
      password: REDIS_PASSWORD,
      db: REDIS_DB,

      retryStrategy: (times) => Math.min(times * 50, 2000), // Exponential backoff (max 2s)
      maxRetriesPerRequest: null, // must be null for emailWorker
      //maxRetriesPerRequest: 5, // Limit retries per request
      enableAutoPipelining: true, // Optimize multiple requests
      connectTimeout: 10000, // Fail fast if connection cannot be established
    });

    // Event Listeners
    redisClient.on("connect", () =>
      logger.info(LogEventsKey.REDIS_CONNECTED, {
        meta: { message: "✅ Redis connected" },
      }),
    );

    redisClient.on("ready", () =>
      logger.info(LogEventsKey.REDIS_READY_TO_USE, {
        meta: { message: "🚀 Redis ready to use!" },
      }),
    );

    redisClient.on("error", (err) => {
      logger.error(LogEventsKey.REDIS_ERROR, { meta: { err } });
      if (config.ENV === ApplicationEnvironment.PRODUCTION) {
        process.exit(1); // Exit only in production if Redis is critical
      }
    });

    redisClient.on("reconnecting", () =>
      logger.info(LogEventsKey.REDIS_RECONNECTING, {
        meta: { message: "🔄 Redis reconnecting..." },
      }),
    );

    redisClient.on("end", () =>
      logger.warn(LogEventsKey.REDIS_DISCONNECTED, {
        meta: { message: "🚫 Redis connection closed" },
      }),
    );

    return redisClient;
  } catch (error) {
    logger.error("❌ Redis connection failed", { meta: { error } });
    throw error; // Ensure calling service knows about the failure
  }
}

// Get Redis Client (Ensuring Connection)
export async function getRedisClient(): Promise<Redis> {
  return redisClient || connectRedis();
}

// Disconnect Redis Client Gracefully
export async function disconnectRedis(): Promise<void> {
  if (redisClient) {
    try {
      await redisClient.quit();
      redisClient = null;

      logger.warn(LogEventsKey.REDIS_DISCONNECTED, {
        meta: { message: "🚫 Redis connection closed gracefully" },
      });
    } catch (error) {
      logger.error(LogEventsKey.REDIS_ERROR, { meta: { error } });
    }
  }
}
