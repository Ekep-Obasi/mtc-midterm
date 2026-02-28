"use client";

import { Task, taskApi } from "@/lib/task";
import { useState } from "react";

interface TaskFormProps {
  onCreate: (task: Task) => void;
}

export const TaskForm = ({ onCreate }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const task = await taskApi.createTask({
        title,
        description,
        assignedTo,
        status: "Pending",
      });

      onCreate(task);
      setTitle("");
      setDescription("");
      setAssignedTo("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border p-4 rounded-md shadow-md sm:w-1/3 mx-auto">
      <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
        <legend>Create Task</legend>
        {error && <p className="text-red-600">{error}</p>}
        <label htmlFor="title">Title</label>
        <input
          className="border p-2 rounded-md"
          type="text"
          id="title"
          name="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          minLength={3}
          maxLength={100}
          required
        />
        <label htmlFor="description">Description</label>
        <input
          className="border p-2 rounded-md"
          type="text"
          id="description"
          name="description"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          minLength={5}
          maxLength={500}
          required
        />
        <label htmlFor="assignedTo">Assigned To</label>
        <input
          className="border p-2 rounded-md"
          type="text"
          id="assignedTo"
          name="assignedTo"
          placeholder="Assigned To"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          minLength={2}
          maxLength={100}
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded-md disabled:opacity-60"
          disabled={isSubmitting}
        >
          Create Task
        </button>
      </form>
    </div>
  );
};
