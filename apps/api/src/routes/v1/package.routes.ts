import { Router } from "express";
import packageController from "../../controllers/package.controller";
import {
  authenticateUser,
  authorizeRoles,
} from "../../middlewares/auth.middleware";
import { EUserRole } from "../../constants/application";

const packageRouter = Router();

// Public routes
packageRouter.get("/slug/:slug", packageController.getPackageBySlug);
packageRouter.get("/list", packageController.getPackageSlugs);
packageRouter.get("/similar", packageController.getSimilarPaginatedPackages);

packageRouter.get("/", packageController.getPaginatedPackages);

// Apply auth middleware to protected routes
packageRouter.use(authenticateUser, authorizeRoles(EUserRole.ADMIN));

// Protected routes
packageRouter.post("/", packageController.createPackage);
packageRouter.get("/:id", packageController.getPackageById);
packageRouter.put("/:id", packageController.updatePackage);
packageRouter.delete("/:id", packageController.deletePackage);

export default packageRouter;
