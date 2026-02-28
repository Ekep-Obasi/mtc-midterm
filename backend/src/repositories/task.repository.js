import TaskModel from "../models/task.js";

export class TaskRepository {
  constructor() {
    this.taskModel = TaskModel;
  }

  async createTask(task) {
    return await this.taskModel.create(task);
  }

  async getTasks() {
    return await this.taskModel.find();
  }

  async getTaskById(id) {
    return await this.taskModel.findById(id);
  }

  async updateTaskStatus(id, status) {
    return await this.taskModel.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
  }

  async deleteTask(id) {
    return await this.taskModel.findByIdAndDelete(id);
  }
}
