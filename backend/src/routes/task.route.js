import express from "express";
import { TaskController } from "../controller/task.controller.js";

const router = express.Router();

const taskController = new TaskController();

router.post("/", taskController.createTask.bind(taskController));

router.get("/", taskController.getTasks.bind(taskController));

router.get("/:id", taskController.getTaskById.bind(taskController));

router.patch("/:id/status", taskController.updateTaskStatus.bind(taskController));

router.delete("/:id", taskController.deleteTask.bind(taskController));

export default router;
