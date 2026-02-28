import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      minlength: 5,
      maxlength: 500,
      trim: true,
    },
    assignedTo: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 100,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export const taskStatuses = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
};

export const statusTransitions = {
  [taskStatuses.PENDING]: [taskStatuses.IN_PROGRESS],
  [taskStatuses.IN_PROGRESS]: [taskStatuses.COMPLETED],
  [taskStatuses.COMPLETED]: [],
};

export default mongoose.model("Task", TaskSchema);
