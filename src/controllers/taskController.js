import { Database } from "../config/database.js";
import { randomUUID } from "node:crypto";

const database = new Database();

class TaskController {
  async createTask(req, res) {
    const { title, description, completed = false } = req.body;
    const created_at = new Date(),
      updated_at = new Date();

    const data = {
      id: randomUUID(),
      title,
      description,
      completed,
      created_at,
      updated_at,
    };

    database.insert("tasks", data);

    res
      .setHeader("Content-Type", "application/json")
      .writeHead(201)
      .end(JSON.stringify({ message: "Task created succesfully", data }));
  }

  async getTasks(req, res) {}
}

export default new TaskController();
