import { User } from "../models/user.models.js";
import { Project } from "../models/project.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { AsyncHandler } from "../utils/async-handler.js";
import mongoose, { mongo } from "mongoose";
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js";

const getTasks = AsyncHandler(async (req, res) => {
  // test
});
const createTask = AsyncHandler(async (req, res) => {
  // test
});
const getTaskById = AsyncHandler(async (req, res) => {
  // test
});
const updateTask = AsyncHandler(async (req, res) => {
  // test
});
const deleteTask = AsyncHandler(async (req, res) => {
  // test
});
const createSubTask = AsyncHandler(async (req, res) => {
  // test
});
const updateSubTask = AsyncHandler(async (req, res) => {
  // test
});
const deleteSubTask = AsyncHandler(async (req, res) => {
  // test
});

export {
    createSubTask,
    createTask,
    getTaskById,
    getTasks,
    updateSubTask,
    updateTask,
    deleteSubTask,
    deleteTask
}
