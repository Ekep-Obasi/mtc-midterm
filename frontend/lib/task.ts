export interface Task {
  _id: string;
  title: string;
  description: string;
  assignedTo: string;
  status: "Pending" | "In Progress" | "Completed";
  createdAt: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const JSON_HEADERS = { "Content-Type": "application/json" };

const parseResponse = async <T>(response: Response): Promise<T> => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMessage = (data as { error?: string }).error || "Request failed";
    throw new Error(errorMessage);
  }
  return data as T;
};

export const taskApi = {
  createTask: async (
    task: Omit<Task, "_id" | "createdAt">,
  ): Promise<Task> => {
    const response = await fetch(`${API_URL}/api/tasks`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(task),
    });
    return parseResponse<Task>(response);
  },

  getTasks: async (): Promise<Task[]> => {
    const response = await fetch(`${API_URL}/api/tasks`);
    return parseResponse<Task[]>(response);
  },

  getTaskById: async (id: string): Promise<Task> => {
    const response = await fetch(`${API_URL}/api/tasks/${id}`);
    return parseResponse<Task>(response);
  },

  updateTaskStatus: async (
    id: string,
    status: Task["status"],
  ): Promise<Task> => {
    const response = await fetch(`${API_URL}/api/tasks/${id}/status`, {
      method: "PATCH",
      headers: JSON_HEADERS,
      body: JSON.stringify({ status }),
    });
    return parseResponse<Task>(response);
  },
  
  deleteTask: async (
    id: string,
  ): Promise<{ message: string }> => {
    const response = await fetch(`${API_URL}/api/tasks/${id}`, {
      method: "DELETE",
    });
    return parseResponse<{ message: string }>(response);
  },
};
