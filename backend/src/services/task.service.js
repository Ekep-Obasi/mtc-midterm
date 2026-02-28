import { TaskRepository } from "../repositories/task.repository.js";

export class TaskService {
  constructor(taskRepository) {
    this.taskRepository = new TaskRepository();
  }

  async createTask(task) {
    return await this.taskRepository.createTask(task);
  }

  async getTasks() {
    return (await this.taskRepository.getTasks()) ?? [];
  }

  async getTaskById(id) {
    return (await this.taskRepository.getTaskById(id)) ?? null;
  }

  async updateTaskStatus(id, status) {
    return (await this.taskRepository.updateTaskStatus(id, status)) ?? null;
  }

  async deleteTask(id) {
    return (await this.taskRepository.deleteTask(id)) ?? null;
  }
}
