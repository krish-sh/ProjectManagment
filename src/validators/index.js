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
import { AvailableUserRole } from "../utils/constants.js";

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

const createProjectValidator = () => {
  return [
    body("name").notEmpty().withMessage("Name is required "),
    body("description").optional(),
  ];
};

const addMemberToProjectValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("Emial is required")
      .isEmail()
      .withMessage("Email is invalid"),
    body("role")
      .notEmpty()
      .withMessage("Role is required")
      .isIn(AvailableUserRole)
      .withMessage("Role is Invalid"),
  ];
};

const createTaskValidator = () => {
  return [
    body("title").notEmpty().withMessage("Title is required"),
    body("description").optional(),
    body("attachement").optional(),
  ];
};

const addSubTaskValidator = () => {
  return [
    body("title").notEmpty().withMessage("Title is required"),
    body("task").notEmpty().withMessage("task is required"),
  ];
};

export {
  userRegisterValid,
  userLoginValid,
  userCurrentPasswordChangeValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
  createProjectValidator,
  addMemberToProjectValidator,
  createTaskValidator,
  addSubTaskValidator,
};
