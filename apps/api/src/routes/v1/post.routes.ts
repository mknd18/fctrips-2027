import { Router } from "express";
import postController from "../../controllers/post.controller";
import {
  authenticateUser,
  authorizeRoles,
} from "../../middlewares/auth.middleware";
import { EUserRole } from "../../constants/application";

const postRouter = Router();

// Public routes
postRouter.get("/slug/:slug", postController.getPostBySlug);
postRouter.get("/recent", postController.getRecentPosts);
postRouter.get("/related", postController.getRelatedPosts); // update this use limit in query currently use body

postRouter.get("/", postController.getPaginatedPosts);

// Apply auth middleware to protected routes
postRouter.use(authenticateUser, authorizeRoles(EUserRole.ADMIN));

// Protected routes
postRouter.post("/", postController.createPost);
postRouter.get("/:id", postController.getPostById);
postRouter.put("/:id", postController.updatePost);
postRouter.delete("/:id", postController.deletePost);

export default postRouter;
