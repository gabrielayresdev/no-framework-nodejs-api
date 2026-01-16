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

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(201)
      .end(JSON.stringify({ message: "Task created succesfully", data }));
  }

  async createTasks(req, res) {
    const tasks = req.body;

    tasks.forEach(({ title, description, completed }) => {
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
    });

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(201)
      .end(
        JSON.stringify({ message: `${tasks.length} tasks created succesfully` })
      );
  }

  async getTasks(req, res) {
    const { search, completed } = req.query;

    const tasks = database.select(
      "tasks",
      search || completed
        ? {
            title: search,
            description: search,
            completed: completed,
          }
        : null
    );

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(200)
      .end(JSON.stringify({ results: tasks }));
  }

  async getTask(req, res) {
    const { id } = req.params;

    if (!id)
      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(404)
        .end(JSON.stringify({ message: "Please, provide an ID", results: [] }));

    const task = database.select("tasks", {
      id,
    });

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(200)
      .end(JSON.stringify({ results: task }));
  }

  async updateTask(req, res) {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    const task = database.select("tasks", {
      id,
    });

    if (!task.length)
      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(404)
        .end(JSON.stringify({ message: "No tasks found", results: [] }));

    const updated_at = new Date();

    const data = {
      title: title ? title : task[0].title,
      description: description ? description : task[0].description,
      completed: completed === undefined ? task[0].completed : completed,
      created_at: task[0].created_at,
      updated_at: updated_at,
    };

    database.update("tasks", id, data);

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(200)
      .end(JSON.stringify({ message: "Task updated succesfully" }));
  }

  async changeTaskComplete(req, res) {
    const { id } = req.params;
    const task = database.select("tasks", {
      id,
    });

    if (!task.length)
      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(404)
        .end(JSON.stringify({ message: "No tasks found", results: [] }));

    const updated_at = new Date();

    const data = {
      title: task[0].title,
      description: task[0].description,
      completed: !task[0].completed,
      created_at: task[0].created_at,
      updated_at: updated_at,
    };
    database.update("tasks", id, data);

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(200)
      .end(JSON.stringify({ message: "Task updated succesfully", data }));
  }

  async deleteTask(req, res) {
    const { id } = req.params;
    const task = database.select("tasks", {
      id,
    });

    if (!task.length)
      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(404)
        .end(JSON.stringify({ message: "No tasks found", results: [] }));

    database.delete("tasks", id);

    return res
      .setHeader("Content-Type", "application/json")
      .writeHead(200)
      .end(JSON.stringify({ message: "Task deleted succesfully" }));
  }
}

export default new TaskController();
