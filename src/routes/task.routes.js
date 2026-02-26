import { Router } from "express";
import {
  createSubTask,
  createTask,
  getTaskById,
  getTasks,
  updateSubTask,
  updateTask,
  deleteSubTask,
  deleteTask,
} from "../controllers/task.controllers.js";

import {
  createTaskValidator,
  addSubTaskValidator,
} from "../validators/index.js";

import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";

import { UserRoleEnum } from "../utils/constants.js";
import { validate } from "../middlewares/validator.middleware.js";

const router = Router();

router.use(verifyJWT);

router
  .route("/:projectId/tasks")
  .get(
    validateProjectPermission([UserRoleEnum.ADMIN, UserRoleEnum.MEMBER]),
    getTasks,
  )
  .post(
    validateProjectPermission([UserRoleEnum.ADMIN, UserRoleEnum.MEMBER]),
    createTaskValidator(),
    validate,
    createTask,
  );

router
  .route("/:projectId/tasks/:taskId")
  .get(
    validateProjectPermission([UserRoleEnum.ADMIN, UserRoleEnum.MEMBER]),
    getTaskById,
  )
  .put(
    validateProjectPermission([UserRoleEnum.ADMIN, UserRoleEnum.MEMBER]),
    createTaskValidator(),
    validate,
    updateTask,
  )
  .delete(validateProjectPermission([UserRoleEnum.ADMIN]), deleteTask);

router
  .route("/:projectId/tasks/:taskId/subtasks")
  .post(
    validateProjectPermission([UserRoleEnum.ADMIN, UserRoleEnum.MEMBER]),
    addSubTaskValidator(),
    validate,
    createSubTask,
  );

router
  .route("/:projectId/tasks/:taskId/subtasks/:subTaskId")
  .put(
    validateProjectPermission([UserRoleEnum.ADMIN]),
    addSubTaskValidator(),
    validate,
    updateSubTask,
  )
  .delete(validateProjectPermission([UserRoleEnum.ADMIN]), deleteSubTask);

export default router;
