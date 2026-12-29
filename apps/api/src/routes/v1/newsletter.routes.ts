import { Router } from "express";
import newsletterController from "../../controllers/newsletterSubscriber.controller";

const newsletterRouter = Router();

newsletterRouter.post("/", newsletterController.createNewsletterSubscriber);
export default newsletterRouter;
