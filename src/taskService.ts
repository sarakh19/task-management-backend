// Asynchronous task operations.
// Each function returns a Promise. On success the Promise resolves with
// the result; on failure it rejects with an Error (thrown inside the async function).

import { tasks, users } from "./data.js";
import type { CreateTaskInput, Task } from "./types.js";

// Simulates the small delay of a real database or network call.
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Returns a copy so callers cannot change the stored task by accident.
function copyTask(task: Task): Task {
  return { ...task };
}

let nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

export async function getTasks(): Promise<Task[]> {
  await delay(100);
  return tasks.map(copyTask);
}

export async function getTasksByUser(userId: number): Promise<Task[]> {
  await delay(100);
  const userExists = users.some((user) => user.id === userId);
  if (!userExists) {
    throw new Error(`User with id ${userId} does not exist.`);
  }
  return tasks.filter((task) => task.userId === userId).map(copyTask);
}

export async function getTaskById(id: number): Promise<Task> {
  await delay(100);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Task with id ${id} was not found.`);
  }
  return copyTask(task);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  await delay(100);

  const title = input.title.trim();
  if (title.length === 0) {
    throw new Error("Task title must not be empty.");
  }

  const userExists = users.some((user) => user.id === input.userId);
  if (!userExists) {
    throw new Error(`User with id ${input.userId} does not exist.`);
  }

  const newTask: Task = {
    id: nextId++,
    title,
    completed: false,
    userId: input.userId,
  };
  tasks.push(newTask);
  return copyTask(newTask);
}

export async function completeTask(id: number): Promise<Task> {
  await delay(100);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Cannot complete: task with id ${id} was not found.`);
  }
  task.completed = true;
  return copyTask(task);
}

export async function deleteTask(id: number): Promise<Task> {
  await delay(100);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error(`Cannot delete: task with id ${id} was not found.`);
  }
  // splice returns the removed items; we removed exactly one.
  const [removed] = tasks.splice(index, 1);
  if (!removed) {
    throw new Error(`Cannot delete: task with id ${id} was not found.`);
  }
  return copyTask(removed);
}
