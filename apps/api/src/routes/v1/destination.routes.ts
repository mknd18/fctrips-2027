import { Router } from "express";
import destinationController from "../../controllers/destination.controller";
import {
  authenticateUser,
  authorizeRoles,
} from "../../middlewares/auth.middleware";
import { EUserRole } from "../../constants/application";

const destinationRouter = Router();

// Public routes
destinationRouter.get(
  "/slug/:slug",
  destinationController.getDestinationBySlug,
);
// destinationRouter.get("/recent", destinationController.getRecentPosts);
// destinationRouter.get("/related", destinationController.getRelatedPosts); // update this use limit in query currently use body

destinationRouter.get("/", destinationController.getPaginatedDestinations);

// Apply auth middleware to protected routes
destinationRouter.use(authenticateUser, authorizeRoles(EUserRole.ADMIN));

// Protected routes
destinationRouter.post("/", destinationController.createDestination);
destinationRouter.get("/:id", destinationController.getDestinationById);
destinationRouter.put("/:id", destinationController.updateDestination);
destinationRouter.delete("/:id", destinationController.deleteDestination);

export default destinationRouter;
