import { Router } from "express";
import { changePassword, updateProfile, uploadAvatar } from "../controllers/profile.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { globalErrorHandler } from "../middlewares/error.middleware";
import { uploadAvatarMiddleware } from "../middlewares/uploadAvatar.middleware";

const router = Router()

router.use(authenticate)

router.patch("/", updateProfile)
router.patch("/avatar", uploadAvatarMiddleware, uploadAvatar)
router.patch("/password", changePassword)

router.use(globalErrorHandler)

export default router
