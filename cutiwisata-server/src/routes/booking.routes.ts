import { Router } from "express";
import { devAuthFallback } from "../middlewares/devAuth.midleware";
import { uploadProofMiddleware } from "../middlewares/uploadProof.middleware";
import * as controller from "../controllers/booking.controller";

const router = Router();

router.use(devAuthFallback);
router.post("/",controller.handleCreateBooking);
router.get("/me", controller.handleGetMyBookings);
router.get("/room-info/:roomTypeId", controller.handleGetRoomCheckoutInfo);
router.get("/:id", controller.handleGetBooking);
router.patch("/:id/payment-proof", uploadProofMiddleware, controller.handleUploadProof);
router.patch("/:id/cancel", controller.handleCancelBooking);

export default router;
