import taskController from "../controllers/taskController.js";
import { BuildRoutePath } from "../utils/build-route-path.js";

export const routes = [
  {
    method: "POST",
    path: BuildRoutePath("/tasks"),
    handler: taskController.createTask,
  },
  {
    method: "POST",
    path: BuildRoutePath("/tasks-from-csv"),
    handler: taskController.createTasks,
  },
  {
    method: "GET",
    path: BuildRoutePath("/tasks"),
    handler: taskController.getTasks,
  },
  {
    method: "GET",
    path: BuildRoutePath("/tasks/:id"),
    handler: taskController.getTask,
  },
  {
    method: "PUT",
    path: BuildRoutePath("/tasks/:id"),
    handler: taskController.updateTask,
  },
  {
    method: "PATCH",
    path: BuildRoutePath("/tasks/:id/complete"),
    handler: taskController.changeTaskComplete,
  },
  {
    method: "DELETE",
    path: BuildRoutePath("/tasks/:id"),
    handler: taskController.deleteTask,
  },
];
