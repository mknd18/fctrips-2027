import mongoose, { Connection } from "mongoose";
import logger from "./logger";
import config from "./config";
import { LogEventsKey } from "../constants/application";

const MONGO_URI = config.DATABASE_URL;

if (!MONGO_URI) {
  logger.error(LogEventsKey.DATABASE_CONNECTION_ERROR, {
    meta: { message: "Database URL is missing" },
  });
  process.exit(1);
}

let isConnected = false; // Connection state

// MongoDB Connection Function
export async function connectDB(): Promise<void> {
  if (isConnected) {
    logger.info(LogEventsKey.DATABASE_CONNECTED, {
      meta: { message: "Databse already connected!" },
    });
    return;
  }

  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Prevent long waits if DB is unavailable
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      connectTimeoutMS: 30000, // Fail fast if initial connection cannot be established
      maxPoolSize: 10, // Maximum number of sockets the MongoDB driver will keep open for this connection
      minPoolSize: 2, // Minimum number of sockets the MongoDB driver will keep open for this connection
      retryWrites: true, // Enable retryable writes for better reliability
      retryReads: true, // Enable retryable reads for better reliability
    });

    isConnected = true;
    logger.info(LogEventsKey.DATABASE_CONNECTED, {
      meta: { message: "✅ Successfully connected to MongoDB" },
    });
  } catch (error) {
    logger.error(LogEventsKey.DATABASE_CONNECTION_FAILED, {
      meta: { error },
    });
    process.exit(1); // Critical failure, exit process
  }
}

// Get Existing Connection Instance
export const dbConnectionInstance = async (): Promise<Connection> => {
  if (!isConnected) {
    await connectDB();
  }
  return mongoose.connection;
};

// Gracefully Disconnect MongoDB
export async function disconnectDB(): Promise<void> {
  if (isConnected) {
    try {
      await mongoose.disconnect();
      isConnected = false;
      logger.info(LogEventsKey.DATABASE_DISCONNECTED, {
        meta: { message: "✅ MongoDB connection closed gracefully." },
      });
    } catch (error) {
      logger.error(LogEventsKey.DATABASE_DISCONNECTION_FAILED, {
        meta: { error },
      });
      process.exit(1);
    }
  }
}

// Setup MongoDB Event Listeners
mongoose.connection.on("connected", () => {
  logger.info(LogEventsKey.DATABASE_CONNECTED, {
    meta: { message: "✅ Application connected to MongoDB" },
  });
});

mongoose.connection.on("open", () => {
  logger.info(LogEventsKey.DATABASE_READY, {
    meta: { message: "🚀 MongoDB is ready for use" },
  });
});

mongoose.connection.on("disconnecting", () => {
  logger.warn(LogEventsKey.DATABASE_DISCONNECTING, {
    meta: { message: "⚠️ MongoDB disconnecting..." },
  });
});

mongoose.connection.on("disconnected", () => {
  isConnected = false;
  logger.warn(LogEventsKey.DATABASE_DISCONNECTED, {
    meta: { message: "⚠️ MongoDB connection lost" },
  });
});

mongoose.connection.on("reconnected", () => {
  isConnected = true;
  logger.info(LogEventsKey.DATABASE_RECONNECTED, {
    meta: { message: "🔁 MongoDB reconnected successfully" },
  });
});

mongoose.connection.on("close", () => {
  isConnected = false;
  logger.info(LogEventsKey.DATABASE_DISCONNECTED, {
    meta: { message: "MongoDB connection closed" },
  });
});

mongoose.connection.on("error", (err) => {
  logger.error(LogEventsKey.DATABASE_CONNECTION_ERROR, {
    meta: { error: err },
  });
});
