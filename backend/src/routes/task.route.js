import express from "express";
import { TaskController } from "../controller/task.controller";
import task from "../models/task";

const router = express.Router();

const taskController = new TaskController();

router.post("/", taskController.createTask);

router.get("/", taskController.getTasks);

router.get("/:id", taskController.getTaskById);

router.patch("/:id/status", taskController.updateTaskStatus);

router.delete("/:id", taskController.deleteTask);

export default router;
