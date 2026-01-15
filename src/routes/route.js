import taskController from "../controllers/taskController.js";
import { BuildRoutePath } from "../utils/build-route-path.js";

export const routes = [
  {
    method: "POST",
    path: BuildRoutePath("/task/"),
    handler: taskController.createTask,
  },
  {
    method: "PUT",
    path: BuildRoutePath("/users/:id"),
    handler: () => {
      console.log("Edição de um usuário");
    },
  },
];
