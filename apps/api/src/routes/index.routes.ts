import { Router } from "express";
import v1Routers from "./v1/v1.routes";
import { welcomeController } from "../controllers/website.controller";

const router = Router();

router.get("/", welcomeController);
router.use("/api/v1", v1Routers);

export default router;

//authenticateUser
