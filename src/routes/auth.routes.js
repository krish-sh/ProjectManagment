import { Router } from "express";
import {
  registerUser,
  login,
  logoutUser,
  verifyEmail,
  refreshAccessToken,
  resetForgotPassword,
  forgotPasswordRequest,
  getCurrentUser,
  changeCurrentPassword,
  resendEmailVerification,
} from "../controllers/auth.controller.js";
import {
  userRegisterValid,
  userLoginValid,
  userCurrentPasswordChangeValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
} from "../validators/index.js";
import { validate } from "../middlewares/validator.middleware.js";
import verifyJWt from "../middlewares/auth.middleware.js";

const router = Router();
//  unsecured routes
router.route("/register").post(userRegisterValid(), validate, registerUser);
router.route("/login").post(userLoginValid(), validate, login);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router
  .route("/forgot-password")
  .post(userForgotPasswordValidator(), validate, forgotPasswordRequest);
router
  .route("/reset-password/:resetToken")
  .post(userResetForgotPasswordValidator(), validate, resetForgotPassword);

// secure routes

router.route("/logout").post(verifyJWt, logoutUser);
router.route("/current-user").post(verifyJWt, getCurrentUser);
router
  .route("/change-password")
  .post(
    verifyJWt,
    userCurrentPasswordChangeValidator(),
    validate,
    changeCurrentPassword,
  );
router
  .route("/resend-email-verifcation")
  .get(verifyJWt, resendEmailVerification);

export default router;
