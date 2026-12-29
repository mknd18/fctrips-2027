import { Router } from "express";
import categoryController from "../../controllers/category.controller";
import {
  authenticateUser,
  authorizeRoles,
} from "../../middlewares/auth.middleware";
import { EUserRole } from "../../constants/application";

const categoryRouter = Router();

// Public routes
categoryRouter.get("/", categoryController.getCategories);
categoryRouter.get("/:slug", categoryController.getCategoryBySlug);

// Apply auth middleware to protected routes
categoryRouter.use(authenticateUser, authorizeRoles(EUserRole.ADMIN));

// Protected routes
categoryRouter.post("/", categoryController.createCategory);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.put("/:id", categoryController.updateCategory);
categoryRouter.delete("/:id", categoryController.deleteCategory);

export default categoryRouter;
