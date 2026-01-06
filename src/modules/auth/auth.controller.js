import { Router } from "express";
import * as authService from "./services/authentication.service.js"
import { signUpSchema } from "../../validators/auth.schema.js";
import { validationMiddleware } from "../../middlewares/validation.middleware.js";
const authController=Router();

authController.post("/signup",validationMiddleware(signUpSchema),authService.signUpService)
authController.post("/signin",authService.signInService)
authController.get("/verify/:token",authService.verifyEmailService)
authController.post("/refresh-token",authService.RefreshTokenService)
authController.post("/signout",authService.SignOutService)
authController.patch("/forget-password",authService.forgetPasswordService)
authController.put("/reset-password",authService.resetPasswordService)
export default authController;