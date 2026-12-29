import { Router } from "express";
import authController from "../../controllers/auth.controller";
import configController from "../../controllers/website.controller";
import postRouter from "./post.routes";
import categoryRouter from "./category.routes";
import tagRouter from "./tag.routes";
import destinationRouter from "./destination.routes";
import packageRouter from "./package.routes";
import leadRouter from "./lead.routes";
import newsletterRouter from "./newsletter.routes";
import { authenticateUser } from "../../middlewares/auth.middleware";

const v1Routers = Router();

v1Routers.post("/register", authController.register);
v1Routers.put("/verification/:token", authController.verification);
v1Routers.post("/login", authController.login);
v1Routers.put("/forgot-password", authController.forgotPassword);
v1Routers.put("/reset-password/:token", authController.resetPassword);
v1Routers.put(
  "/change-password",
  authenticateUser,
  authController.changePassword,
);
v1Routers.post("/refresh-token", authController.refreshToken);
v1Routers.get(
  "/self-identification",
  authenticateUser,
  authController.selfIdentification,
);
v1Routers.put("/logout", authController.logout);

v1Routers.use("/blog", postRouter);
v1Routers.use("/category", categoryRouter);
v1Routers.use("/tag", tagRouter);

v1Routers.use("/destination", destinationRouter);
v1Routers.use("/package", packageRouter);
v1Routers.use("/enquiry", leadRouter);
v1Routers.use("/newsletter", newsletterRouter);

v1Routers.get("/config", configController);

export default v1Routers;
