import { Router } from "express";
import { checkVerifyToken, registerTenant, registerUser, resendVerifyEmail, verifyTenantEmail, verifyUserEmail } from "../controllers/auth.register.controller";
import { checkResetToken, forgotPassword, getMe, loginTenant, loginUser, logout, resetPassword } from "../controllers/auth.session.controller";
import { completeTenantProfile, googleAuth } from "../controllers/auth.google.controller";
import { authenticate, authorizeRoles } from "../middlewares/auth.middleware";
import { globalErrorHandler } from "../middlewares/error.middleware";

const router = Router()

router.post("/user/register", registerUser)
router.post("/tenant/register", registerTenant)
router.post("/resend-verification", resendVerifyEmail)
router.get("/verify-email/check", checkVerifyToken)
router.post("/user/verify-email", verifyUserEmail)
router.post("/tenant/verify-email", verifyTenantEmail)

router.post("/user/login", loginUser)
router.post("/tenant/login", loginTenant)
router.post("/logout", logout)
router.get("/me", authenticate, getMe)

router.post("/forgot-password", forgotPassword)
router.get("/reset-password/check", checkResetToken)
router.post("/reset-password", resetPassword)

router.post("/google", googleAuth)
router.post("/tenant/complete-profile", authenticate, authorizeRoles("TENANT"), completeTenantProfile)

router.use(globalErrorHandler)

export default router