"use client";

import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { Task, taskApi } from "@/lib/task";
import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const fetchedTasks = await taskApi.getTasks();
        setTasks(fetchedTasks);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load tasks");
      }
    };

    loadTasks();
  }, []);

  const handleCreateTask = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };

  const handleStatusChange = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task._id === updatedTask._id ? updatedTask : task)),
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task._id !== taskId));
  };

  return (
    <div className="flex flex-col gap-4 mt-30">
      {error && <p className="text-red-600 text-center">{error}</p>}
      <TaskForm onCreate={handleCreateTask} />
      <div className="flex justify-center">
        <TaskList
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteTask}
        />
      </div>
    </div>
  );
}
