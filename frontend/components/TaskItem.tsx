import { Task, taskApi } from "@/lib/task";
import { useState } from "react";

interface TaskItemProps {
  task: Task;
  onStatusChange: (updatedTask: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  const [error, setError] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleStatusChange = async (newStatus: Task["status"]) => {
    setError("");
    setIsUpdating(true);
    try {
      const updatedTask = await taskApi.updateTaskStatus(task._id, newStatus);
      onStatusChange(updatedTask);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    setIsDeleting(true);
    try {
      await taskApi.deleteTask(task._id);
      onDelete(task._id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete task");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="border p-4 rounded-md shadow-md mb-3">
      <h2 className="text-xl font-bold">{task.title}</h2>
      <p className="text-gray-700">{task.description}</p>
      <p className="text-gray-500">Assigned to: {task.assignedTo}</p>
      <p className="text-gray-500">
        Created: {new Date(task.createdAt).toLocaleDateString()}
      </p>

      <div className="mt-3 flex gap-2 items-center">
        <label htmlFor={`status-${task._id}`} className="text-sm">
          Status
        </label>
        <select
          id={`status-${task._id}`}
          className="border rounded-md p-1"
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value as Task["status"])}
          disabled={isUpdating}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button
          type="button"
          className="bg-red-500 text-white px-2 py-1 rounded-md disabled:opacity-60"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          Delete
        </button>
      </div>
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  );
}
