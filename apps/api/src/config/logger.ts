import util from "util";
import fs from "fs";
import winston from "winston";

import config from "./config";
import { ApplicationEnvironment } from "../constants/application";

// Ensure log directory exists
const LOG_DIR = config.LOG_DIR;
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

// Custom Logger Interface
interface CustomLogger extends winston.Logger {
  fatal: winston.LeveledLogMethod;
  error: winston.LeveledLogMethod;
  warn: winston.LeveledLogMethod;
  success: winston.LeveledLogMethod;
  info: winston.LeveledLogMethod;
  debug: winston.LeveledLogMethod;
  email: winston.LeveledLogMethod;
}

// Define Custom Log Levels and Colors
const customLevels = {
  levels: {
    fatal: 0,
    error: 1,
    warn: 2,
    success: 3,
    info: 4,
    debug: 5,
    email: 6,
  },
  colors: {
    fatal: "bold white bgRed",
    error: "bold red bgBlack",
    warn: "bold black bgYellow",
    success: "bold white bgGreen",
    info: "bold white bgBlue",
    debug: "bold white bgCyan",
    email: "bold blue bgWhite",
    meta: "italic white bgGray",
  },
};

// Apply Custom Colors Before Logger is Created
winston.addColors(customLevels.colors);

const { combine, timestamp, printf, colorize } = winston.format;

// Define Console Log Format
const consoleLogFormat = printf((infoData) => {
  const { level, message, timestamp, meta = {} } = infoData;

  const colorizer = colorize().colorize;

  const customLevel = colorizer(level, ` ${level.toUpperCase()} `);
  const customeTimestamp = `\x1b[36m${timestamp}\x1b[0m`; // Cyan timestamp (only text color)
  const metaText = colorizer("meta", " META ");
  const formattedMeta = util.inspect(meta, {
    showHidden: false,
    depth: null,
    colors: true,
  });

  const customLog = `${customLevel}[${customeTimestamp}]: ${message}\n${metaText}: ${formattedMeta}\n`;

  return customLog;
});

// Define File Log Format (JSON for readability)
const fileLogFormat = printf((info) => {
  const { level, message, timestamp, meta = {} } = info;

  const logMeta: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(meta as Record<string, unknown>)) {
    if (value instanceof Error) {
      logMeta[key] = {
        name: value.name,
        message: value.message,
        trace: value.stack || "",
      };
    } else {
      logMeta[key] = value;
    }
  }

  const logData = {
    level: level.toUpperCase(),
    message,
    timestamp,
    meta: logMeta,
  };

  return JSON.stringify(logData, null, 4);
});

// Initialize Logger with Transports
const logger: CustomLogger = winston.createLogger({
  levels: customLevels.levels,
  defaultMeta: { meta: {} },
  transports: [
    new winston.transports.File({
      filename: `${LOG_DIR}/error.log`,
      level: "error",
      format: combine(
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        fileLogFormat,
      ),
    }),
    new winston.transports.File({
      filename: `${LOG_DIR}/combined.log`,
      level: "email",
      format: combine(
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        fileLogFormat,
      ),
    }),
    ...(config.ENV !== ApplicationEnvironment.PRODUCTION
      ? [
          new winston.transports.Console({
            level: "email",
            handleExceptions: true, // Show errors raised while files load
            format: combine(
              timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
              consoleLogFormat,
            ),
          }),
        ]
      : []),
  ],
  exceptionHandlers: [
    new winston.transports.File({
      filename: `${LOG_DIR}/exceptions.log`,
      format: combine(
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        fileLogFormat,
      ),
    }),
  ],
}) as CustomLogger;

export default logger;
