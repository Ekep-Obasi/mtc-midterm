import { TaskRepository } from "../repositories/task.repository";
import { statusTransitions } from "../models/task";

export class TaskService {
    constructor(taskRepository) {
        this.taskRepository = new TaskRepository();
    }
    
    async createTask(task) {
        return await this.taskRepository.createTask(task);
    }
    
    async getTasks() {
        return await this.taskRepository.getTasks();
    }
    
    async getTaskById(id) {
        return await this.taskRepository.getTaskById(id);
    }
    
    async updateTaskStatus(id, status) {
        const task = await this.taskRepository.getTaskById(id);

        if (!task) {
            throw new Error("Task not found");
        }

        const allowedStatuses = statusTransitions[task.status];

        if (!allowedStatuses.includes(status)) {
            throw new Error(
                `Invalid status transition from ${task.status} to ${status}`,
            );
        }

        return await this.taskRepository.updateTaskStatus(id, status);
    }
    
    async deleteTask(id) {
        const task = await this.taskRepository.getTaskById(id);

        if (!task) return null;

        return await this.taskRepository.deleteTask(id);
    }
}