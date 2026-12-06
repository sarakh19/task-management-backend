import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  completeTask,
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByUser,
} from "../src/taskService.js";

describe("getTasks", () => {
  it("returns copies, so callers cannot change stored tasks", async () => {
    const [first] = await getTasks();
    assert.ok(first);
    first.title = "changed";
    const again = await getTaskById(first.id);
    assert.notEqual(again.title, "changed");
  });
});

describe("getTasksByUser", () => {
  it("returns only the tasks of that user", async () => {
    const list = await getTasksByUser(1);
    assert.ok(list.length > 0);
    for (const task of list) assert.equal(task.userId, 1);
  });

  it("rejects when the user does not exist", async () => {
    await assert.rejects(getTasksByUser(99), /User with id 99 does not exist/);
  });
});

describe("getTaskById", () => {
  it("rejects when the task does not exist", async () => {
    await assert.rejects(getTaskById(999), /was not found/);
  });
});

describe("createTask", () => {
  it("creates a pending task with a trimmed title and a new id", async () => {
    const task = await createTask({ title: "  Write tests  ", userId: 2 });
    assert.equal(task.title, "Write tests");
    assert.equal(task.completed, false);
    const ids = (await getTasks()).map((t) => t.id);
    assert.equal(ids.filter((id) => id === task.id).length, 1);
  });

  it("rejects an empty title", async () => {
    await assert.rejects(createTask({ title: "   ", userId: 1 }), /must not be empty/);
  });

  it("rejects an unknown user", async () => {
    await assert.rejects(createTask({ title: "Task", userId: 42 }), /does not exist/);
  });
});

describe("completeTask", () => {
  it("marks a task as completed", async () => {
    const created = await createTask({ title: "Finish", userId: 1 });
    const done = await completeTask(created.id);
    assert.equal(done.completed, true);
  });

  it("rejects a missing task", async () => {
    await assert.rejects(completeTask(999), /Cannot complete/);
  });
});

describe("deleteTask", () => {
  it("deletes a task once, then rejects the second delete", async () => {
    const created = await createTask({ title: "Temporary", userId: 1 });
    const removed = await deleteTask(created.id);
    assert.equal(removed.id, created.id);
    await assert.rejects(getTaskById(created.id), /was not found/);
    await assert.rejects(deleteTask(created.id), /Cannot delete/);
  });
});
