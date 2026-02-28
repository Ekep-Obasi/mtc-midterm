import { TaskService } from "../services/task.service";

export class TaskController {
    constructor(taskService) {
        this.taskService = new TaskService();
    }

    async createTask(req, res) {
        try {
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
        try {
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
        try {
            await this.taskService.deleteTask(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}