// Data shapes used across the project.

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  userId: number; // the id of the User who owns this task
}

// The data a caller provides to create a task.
// `id` and `completed` are set by the service, so they are omitted here.
export type CreateTaskInput = Omit<Task, "id" | "completed">;
