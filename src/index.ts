// Entry point: demonstrates each task operation, both success and failure cases.

import {
  completeTask,
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByUser,
} from "./taskService.js";
import type { Task } from "./types.js";

// In TypeScript strict mode, a caught value has type `unknown`,
// so we check it before reading `.message`.
function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function formatTask(task: Task): string {
  const status = task.completed ? "done" : "pending";
  return `#${task.id} "${task.title}" [${status}] (userId: ${task.userId})`;
}

// Runs one demo step. The success message is printed only after the
// operation resolves, so a failed operation can never print a success message.
async function runStep<T>(
  label: string,
  operation: () => Promise<T>,
  describe: (result: T) => string,
): Promise<void> {
  try {
    const result = await operation();
    console.log(`✅ SUCCESS | ${label}: ${describe(result)}`);
  } catch (error) {
    console.log(`❌ FAILURE | ${label}: ${getErrorMessage(error)}`);
  }
}

async function main(): Promise<void> {
  console.log("=== Task Management Backend Demo ===\n");

  await runStep("Get all tasks", getTasks, (list) =>
    `${list.length} tasks\n${list.map((t) => `   - ${formatTask(t)}`).join("\n")}`,
  );

  await runStep(
    "Create a valid task",
    () => createTask({ title: "Write the README", userId: 1 }),
    formatTask,
  );

  await runStep(
    "Create a task with an empty title",
    () => createTask({ title: "   ", userId: 1 }),
    formatTask,
  );

  await runStep("Get existing task (id 1)", () => getTaskById(1), formatTask);

  await runStep("Get missing task (id 999)", () => getTaskById(999), formatTask);

  await runStep("Get tasks of user 1", () => getTasksByUser(1), (list) =>
    `${list.length} tasks\n${list.map((t) => `   - ${formatTask(t)}`).join("\n")}`,
  );

  await runStep("Get tasks of a missing user (id 99)", () => getTasksByUser(99), (list) =>
    `${list.length} tasks`,
  );

  await runStep("Complete task (id 2)", () => completeTask(2), formatTask);

  await runStep("Complete missing task (id 999)", () => completeTask(999), formatTask);

  await runStep("Delete task (id 3)", () => deleteTask(3), formatTask);

  await runStep("Delete the same task again (id 3)", () => deleteTask(3), formatTask);

  await runStep("Get all tasks after changes", getTasks, (list) =>
    `${list.length} tasks\n${list.map((t) => `   - ${formatTask(t)}`).join("\n")}`,
  );

  console.log("\n=== Demo finished ===");
}

main().catch((error: unknown) => {
  console.error("Unexpected error:", getErrorMessage(error));
  process.exitCode = 1;
});
