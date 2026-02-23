import { body } from "express-validator";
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
} from "../controllers/auth.controller.js";

const userRegisterValid = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email field Required")
      .isEmail()
      .withMessage("Email is Invalid"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLowercase()
      .withMessage("Usernmae must be in Lowercase")
      .isLength({ min: 3 })
      .withMessage("Usernmae must be 3 characters long"),
    body("password").trim().notEmpty().withMessage("Passowrd is Required"),
    body("fullName").optional().trim(),
  ];
};

const userLoginValid = () => {
  return [
    body("email").isEmail().withMessage("Email is Required"),
    body("password").notEmpty().withMessage("Password is required"),
  ];
};

const userCurrentPasswordChangeValidator = () => {
  return [
    body("oldPassword").notEmpty().withMessage("Old password is required"),
    body("newPassword").notEmpty().withMessage("New password is required"),
  ];
};

const userForgotPasswordValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("email is required")
      .isEmail()
      .withMessage("Email is Invalid"),
  ];
};
const userResetForgotPasswordValidator = () => {
  return [body("newPassword").notEmpty().withMessage("Password is requied")];
};

export {
  userRegisterValid,
  userLoginValid,
  userCurrentPasswordChangeValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
};
