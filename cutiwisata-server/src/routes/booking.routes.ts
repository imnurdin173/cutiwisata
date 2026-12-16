import { Router } from "express";
import { uploadProofMiddleware } from "../middlewares/uploadProof.middleware";
import * as controller from "../controllers/booking.controller";
import { authenticate, authorizeRoles } from "../middlewares/auth.middleware";
import { Role } from "../generated/prisma/enums";

const router = Router();

router.use(authenticate, authorizeRoles(Role.USER));
router.post("/",controller.handleCreateBooking);
router.get("/me", controller.handleGetMyBookings);
router.get("/room-info/:roomTypeId", controller.handleGetRoomCheckoutInfo);
router.get("/:id", controller.handleGetBooking);
router.patch("/:id/payment-proof", uploadProofMiddleware, controller.handleUploadProof);
router.patch("/:id/cancel", controller.handleCancelBooking);

export default router;
