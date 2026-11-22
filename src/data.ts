// In-memory sample data (no database).
// The data resets every time the program starts.

import type { Task, User } from "./types.js";

export const users: User[] = [
  { id: 1, name: "Sara Ahmed", email: "sara@example.com" },
  { id: 2, name: "Omar Ali", email: "omar@example.com" },
];

export const tasks: Task[] = [
  { id: 1, title: "Learn TypeScript interfaces", completed: false, userId: 1 },
  { id: 2, title: "Practice async/await", completed: false, userId: 2 },
  { id: 3, title: "Read about ESM modules", completed: true, userId: 1 },
];
