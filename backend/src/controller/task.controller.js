import { TaskService } from "../services/task.service.js";
import mongoose from "mongoose";
import { taskStatuses } from "../models/task.js";

export class TaskController {
  constructor(taskService) {
    this.taskService = taskService || new TaskService();
  }

  async createTask(req, res, next) {
    try {
      const { title, description, assignedTo, status } = req.body;

      if (!title || !description || !assignedTo) {
        return res
          .status(400)
          .json({ error: "title, description, and assignedTo are required" });
      }

      if (title.trim().length < 3 || title.trim().length > 100) {
        return res
          .status(400)
          .json({ error: "Title must be between 3 and 100 characters" });
      }

      if (description.trim().length < 5 || description.trim().length > 500) {
        return res
          .status(400)
          .json({ error: "Description must be between 5 and 500 characters" });
      }

      if (assignedTo.trim().length < 2 || assignedTo.trim().length > 100) {
        return res
          .status(400)
          .json({ error: "AssignedTo must be between 2 and 100 characters" });
      }

      if (status && !Object.values(taskStatuses).includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }

      const task = await this.taskService.createTask(req.body);
      return res.status(201).json(task);
    } catch (error) {
      return next(error);
    }
  }

  async getTasks(req, res, next) {
    try {
      const tasks = await this.taskService.getTasks();
      return res.status(200).json(tasks);
    } catch (error) {
      return next(error);
    }
  }

  async getTaskById(req, res, next) {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid task id" });
      }

      const task = await this.taskService.getTaskById(id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      return res.status(200).json(task);
    } catch (error) {
      return next(error);
    }
  }

  async updateTaskStatus(req, res, next) {
    const { id } = req.params;
    const { status } = req.body;

    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid task id" });
      }

      // validating status
      if (!status || !Object.values(taskStatuses).includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }

      const task = await this.taskService.updateTaskStatus(
        id,
        status,
      );
      if (!task) return res.status(404).json({ error: "Task not found" });

      return res.status(200).json(task);
    } catch (error) {
      return next(error);
    }
  }

  async deleteTask(req, res, next) {
    const { id } = req.params;

    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid task id" });
      }

      const deletedTask = await this.taskService.deleteTask(id);
      if (!deletedTask) return res.status(404).json({ error: "Task not found" });
      return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
      return next(error);
    }
  }
}
