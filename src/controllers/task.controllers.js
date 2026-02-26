import { User } from "../models/user.models.js";
import { Project } from "../models/project.models.js";
import { Task } from "../models/task.models.js";
import { SubTask } from "../models/subtask.models.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { AsyncHandler } from "../utils/async-handler.js";
import mongoose, { mongo } from "mongoose";

const getTasks = AsyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const project = await Project.findById(projectId);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  const tasks = await Task.find({
    project: new mongoose.Types.ObjectId(projectId),
  }).populate("assignedTo", "avatar username fullName");

  return res
    .status(201)
    .json(new ApiResponse(201, tasks, "Task fetched successfully"));
});

const createTask = AsyncHandler(async (req, res) => {
  const { title, description, assignedTo, status } = req.body;
  const { projectId } = req.params;

  const project = await Project.findById(projectId);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  const files = req.files || [];

  const attachments = files.map((file) => {
    return {
      url: `${process.env.SERVER_URL}/images/${file.originalname}`,
      mimetype: file.mimetype,
      size: file.size,
    };
  });

  const task = await Task.create({
    title,
    description,
    project: new mongoose.Types.ObjectId(projectId),
    assignedTo: assignedTo
      ? new mongoose.Types.ObjectId(assignedTo)
      : undefined,
    assignedBy: new mongoose.Types.ObjectId(req.user._id),
    attachments,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, task, "Task created successfully"));
});

const getTaskById = AsyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const task = await Task.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(taskId),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "assignedTo",
        foreignField: "_id",
        as: "assignedTo",
        pipeline: [
          {
            $project: { _id: 1, username: 1, fullName: 1, avatar: 1 },
          },
        ],
      },
    },
    {
      $lookup: {
        from: "subtasks",
        localField: "_id",
        foreignField: "task",
        as: "subtasks",
        pipeline: [
          {
            $lookup: {
              from: "users",
              localField: "createdBy",
              foreignField: "_id",
              as: "createdBy",
              pipeline: [
                {
                  $project: {
                    _id: 1,
                    username: 1,
                    fullName: 1,
                    avatar: 1,
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      $addFields: {
        createdBy: {
          $arrayElemAt: ["$createdBy", 0],
        },
      },
    },
    {
      $addFields: {
        assignedTo: {
          $arrayElemAt: ["$assignedTo", 0],
        },
      },
    },
  ]);

  if (!task || task.length === 0) {
    throw new ApiError(404, "Task not found");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, task[0], "Task fetched successfully"));
});

const updateTask = AsyncHandler(async (req, res) => {
  const { title, description } = req.body;
  const { taskId } = req.params;

  const task = await Task.findByIdAndUpdate(
    taskId,
    {
      title,
      description,
    },
    {
      new: true,
    },
  );
  if (!task) {
    throw new ApiError(404, "Project not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, task, "Task Updated Successfully"));
});

const deleteTask = AsyncHandler(async (req, res) => {
  const { taskId } = req.params;

  const task = await Task.findByIdAndDelete(taskId);

  if (!task) {
    throw new ApiError(404, "Task is not found");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, task, "Task deleted successfully"));
});

const createSubTask = AsyncHandler(async (req, res) => {
  const { title, task, createdBy } = req.body;
  const { taskId } = req.params;

  const tasks = await Task.findById(taskId);
  if (!tasks) {
    throw new ApiError(404, "Task not found");
  }

  const result = await SubTask.create({
    title,
    task: new mongoose.Types.ObjectId(taskId),
    createdBy: new mongoose.Types.ObjectId(req.user._id),
  });

  return res
    .status(201)
    .json(new ApiResponse(201, result, "SubTask created successfully"));
});

const updateSubTask = AsyncHandler(async (req, res) => {
  const { title } = req.body;
  const { subTaskId, taskId } = req.params;

  let subTask = await Task.findOne({
    _id: new mongoose.Types.ObjectId(subTaskId),
    task: new mongoose.Types.ObjectId(taskId),
  });

  if (!subTask) {
    throw new ApiError(404, "Task is not found");
  }

  subTask = await SubTask.findByIdAndUpdate(
    subTaskId,
    { title },
    { new: true },
  );

  if (!subTask) {
    throw new ApiError(404, "Invalid subTask");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, subTask, "Task Updated successfully"));
});

const deleteSubTask = AsyncHandler(async (req, res) => {
  const { subTaskId, taskId } = req.params;

  let subTask = await Task.findOne({
    _id: new mongoose.Types.ObjectId(subTaskId),
    task: new mongoose.Types.ObjectId(taskId),
  });

  if (!subTask) {
    throw new ApiError(404, "Task is not found");
  }

  subTask = await SubTask.findByIdAndDelete(subTaskId);
  if (!subTask) {
    throw new ApiError(404, "Task is not found");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, subTask, "Task Deleted successfully"));
});

export {
  createSubTask,
  createTask,
  getTaskById,
  getTasks,
  updateSubTask,
  updateTask,
  deleteSubTask,
  deleteTask,
};
