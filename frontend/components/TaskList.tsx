import { Task } from "@/lib/task";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  onStatusChange: (updatedTask: Task) => void;
  onDelete: (taskId: string) => void;
}

export const TaskList = ({ tasks, onStatusChange, onDelete }: TaskListProps) => {
  return (
    <div>
      <h1>Task List</h1>
      {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
