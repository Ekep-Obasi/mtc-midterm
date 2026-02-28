import { TaskService } from "../services/task.service.js";

export class TaskController {
  constructor(taskService) {
    this.taskService = new TaskService();
  }

  async createTask(req, res) {
    try {
      if (!req.body.title || !req.body.description || !req.body.assignedTo) {
        return res
          .status(400)
          .json({ error: "Title, description, and assignedTo are required" });
      }

      if (req.body.title.length < 3 || req.body.title.length > 100) {
        return res
          .status(400)
          .json({ error: "Title must be between 3 and 100 characters" });
      }

      if (
        req.body.description.length < 5 ||
        req.body.description.length > 500
      ) {
        return res
          .status(400)
          .json({ error: "Description must be between 5 and 500 characters" });
      }

      if (req.body.assignedTo.length < 2 || req.body.assignedTo.length > 100) {
        return res
          .status(400)
          .json({ error: "AssignedTo must be between 2 and 100 characters" });
      }

      if (
        !req.body.status ||
        !Object.values(taskStatuses).includes(req.body.status)
      ) {
        return res.status(400).json({ error: "Invalid status" });
      }

      const task = await this.taskService.createTask(req.body);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getTasks(req, res) {
    try {
      const tasks = await this.taskService.getTasks();
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTaskById(req, res) {
    try {
      const task = await this.taskService.getTaskById(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(200).json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateTaskStatus(req, res) {
    const { id } = req.params;
    const { status } = req.body;

    try {
      if (!task) return res.status(404).json({ error: "Task not found" });

      // validating status
      if (!status || !Object.values(taskStatuses).includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }

      const task = await this.taskService.updateTaskStatus(
        req.params.id,
        req.body.status,
      );

      res.status(200).json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteTask(req, res) {
    const { id } = req.params;

    try {
      if (!task) return res.status(404).json({ error: "Task not found" });

      await this.taskService.deleteTask(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
