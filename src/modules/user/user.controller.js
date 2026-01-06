import { Router } from "express";
import * as  profileService from "./service/profile.service.js";
import { authenticationMiddleware, authorizationMiddleware } from "../../middlewares/authentication.middleware.js";
import { systemRoles } from "../../constants/constants.js";
import { errorHandler } from "../../middlewares/error-handler.middleware.js";
const userController=Router();
const {ADMIN,USER,SUPER_ADMIN}=systemRoles
userController.use(authenticationMiddleware())
userController.get("/profile",authorizationMiddleware([USER]),errorHandler(profileService.profileService))
userController.patch("/update-password",errorHandler(profileService.updatePasswordService))
userController.put("/update-profile",errorHandler(profileService.updateProfileService))
userController.get("/list",authorizationMiddleware([ADMIN,USER]),errorHandler(profileService.listUserService))
export default userController