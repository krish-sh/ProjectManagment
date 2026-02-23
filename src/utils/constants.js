export const UserRoleEnum = {
  ADMIN: "admin",
  PROGRESS_ADMIN: "progress_admin",
  MEMBER: "member",
};

export const AvailableUserRole = Object.values(UserRoleEnum);

export const TaskStatusEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONE: "done",
};

export const AvaliableTaskStatus = Object.values(TaskStatusEnum);
