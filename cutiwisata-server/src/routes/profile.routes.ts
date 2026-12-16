import { Router } from "express";
import { changePassword, confirmChangeEmail, requestChangeEmail, updateProfile, uploadAvatar } from "../controllers/profile.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { globalErrorHandler } from "../middlewares/error.middleware";
import { uploadAvatarMiddleware } from "../middlewares/uploadAvatar.middleware";

const router = Router()

router.post("/verify-change-email", confirmChangeEmail)

router.use(authenticate)

router.patch("/", updateProfile)
router.patch("/avatar", uploadAvatarMiddleware, uploadAvatar)
router.patch("/password", changePassword)
router.post("/change-email", requestChangeEmail)

router.use(globalErrorHandler)

export default router
