import { BuildRoutePath } from "../utils/build-route-path.js";

export const routes = [
  {
    method: "GET",
    path: BuildRoutePath("/users"),
    handler: () => {
      console.log("Listagem de usuários");
    },
  },
  {
    method: "PUT",
    path: BuildRoutePath("/users/:id"),
    handler: () => {
      console.log("Edição de um usuário");
    },
  },
];
