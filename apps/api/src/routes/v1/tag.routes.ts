import { Router } from "express";
import tagController from "../../controllers/tag.controller";
import {
  authenticateUser,
  authorizeRoles,
} from "../../middlewares/auth.middleware";
import { EUserRole } from "../../constants/application";

const tagRouter = Router();

// Public routes
tagRouter.get("/", tagController.getTags);
tagRouter.get("/:slug", tagController.getTagBySlug);
tagRouter.get("/health", tagController.healthCheck);

// Apply auth middleware to protected routes
tagRouter.use(authenticateUser, authorizeRoles(EUserRole.ADMIN));

// Protected routes
tagRouter.post("/", tagController.createTag);
tagRouter.get("/:id", tagController.getTagById);
tagRouter.put("/:id", tagController.updateTag);
tagRouter.delete("/:id", tagController.deleteTag);

export default tagRouter;
