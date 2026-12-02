import { Router } from "express";
import { checkVerifyToken, registerTenant, registerUser, resendVerifyEmail, verifyTenantEmail, verifyUserEmail } from "../controllers/auth.register.controller";
import { globalErrorHandler } from "../middlewares/error.middleware";

const router = Router()

router.post("/user/register", registerUser)
router.post("/tenant/register", registerTenant)
router.post("/resend-verification", resendVerifyEmail)
router.get("/verify-email/check", checkVerifyToken)
router.post("/user/verify-email", verifyUserEmail)
router.post("/tenant/verify-email", verifyTenantEmail)

router.use(globalErrorHandler)

export default router