import { Router } from "express";
import leadController from "../../controllers/lead.controller";
// import {
//   authenticateUser,
//   authorizeRoles,
// } from "../../middlewares/auth.middleware";
// import { EUserRole } from "../../constants/application";

const leadRouter = Router();

// Public routes;
leadRouter.post("/", leadController.createLead);

// Apply auth middleware to protected routes
// leadRouter.use(authenticateUser, authorizeRoles(EUserRole.ADMIN));

// Protected routes
// leadRouter.post("/", packageController.createPackage);
// leadRouter.get("/:id", packageController.getPackageById);
// leadRouter.put("/:id", packageController.updatePackage);
// leadRouter.delete("/:id", packageController.deletePackage);

export default leadRouter;
