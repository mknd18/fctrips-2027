import express, { Application } from "express";
import router from "./routes/index.routes";
import docsRouter from "./routes/docs.routes";
import config from "./config/config";
import errorHandler from "./middlewares/errorHandler.middleware";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import logger from "./config/logger";
//import ExpressMongoSanitize from "./middlewares/mongoSanitize.middleware";

const app: Application = express();

// Middlewares
// app.use(cors({ origin: "http://localhost:7000", credentials: true }));
app.use(cors());
app.use(helmet());

//app.use(ExpressMongoSanitize());
//app.use(ExpressMongoSanitize);

app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  }),
); // Morgan HTTP Logger
app.use(express.static("public"));

// Routes
if (config.API_DOCS) app.use("/api/docs", docsRouter);
app.use(router);

// Global Error Handler
app.use(errorHandler);
export default app;
