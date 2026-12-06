# Task Management Backend (Node.js + TypeScript + ESM)

[![CI](https://github.com/sarakh19/task-management-backend/actions/workflows/ci.yml/badge.svg)](https://github.com/sarakh19/task-management-backend/actions/workflows/ci.yml)

A simple task management backend for learning. It shows how to use TypeScript interfaces, ES Modules, and asynchronous operations with Promises and `async/await`, and how to handle both success and failure cases.

The data is stored **in memory** (there is no database), and the program runs as a command-line demo. It has no HTTP server.

---

## Assignment Requirements

| # | Requirement | Where it is implemented |
|---|-------------|-------------------------|
| 1 | Node.js backend using TypeScript and ESM | `package.json` (`"type": "module"`), `tsconfig.json` (`NodeNext`) |
| 2 | `Task` and `User` interfaces | `src/types.ts` |
| 3 | Async task operations with Promises / async-await | `src/taskService.ts` |
| 4 | Success and failure handling | `src/taskService.ts` (throws errors), `src/index.ts` (try/catch) |
| 5 | Strict mode enabled and npm scripts configured | `tsconfig.json` (`"strict": true`), `package.json` scripts |
| 6 | Verification, GitHub publishing, AI-use disclosure | This README |

---

## Technologies Used

- **Node.js** (v20 or newer; developed with v24)
- **TypeScript** 5 (strict mode)
- **ES Modules (ESM)** with `NodeNext` module resolution
- **tsx** (dev dependency only): runs TypeScript directly while developing
- **@types/node** (dev dependency only): type definitions for Node.js

The project has no runtime dependencies.

---

## Project Structure

```
task-management-backend/
├── src/
│   ├── types.ts         # User and Task interfaces, CreateTaskInput type
│   ├── data.ts          # In-memory sample users and tasks
│   ├── taskService.ts   # Async task operations
│   └── index.ts         # Demo: runs success and failure cases
├── test/
│   └── taskService.test.ts  # Automated tests (node:test)
├── .github/workflows/ci.yml # CI: typecheck, test, build
├── dist/                # Compiled JavaScript (generated, not committed)
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## Installation

```bash
git clone https://github.com/sarakh19/task-management-backend.git
cd task-management-backend
npm install
```

---

## Available npm Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm run dev` | `tsx watch src/index.ts` | Runs the TypeScript source directly and reruns it when a file changes |
| `npm run typecheck` | `tsc --noEmit` | Checks types without writing any output files |
| `npm run build` | `tsc` | Compiles `src/` into JavaScript in `dist/` |
| `npm test` | `node --import tsx --test` | Runs the automated tests for every operation (success and failure) |
| `npm start` | `node dist/index.js` | Runs the compiled JavaScript (run `build` first) |

---

## How to Run

```bash
npm run typecheck   # 1. check types
npm run build       # 2. compile to dist/
npm start           # 3. run the demo
```

To run without building, during development:

```bash
npm run dev
```

---

## Data Models

```ts
interface User {
  id: number;
  name: string;
  email: string;
}

interface Task {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}
```

---

## Implemented Task Operations

All operations are in `src/taskService.ts`. Each one is an `async` function that returns a `Promise`.

| Function | Returns | Fails (rejects) when |
|----------|---------|----------------------|
| `getTasks()` | `Promise<Task[]>` | does not fail |
| `getTasksByUser(userId)` | `Promise<Task[]>` | the user does not exist |
| `getTaskById(id)` | `Promise<Task>` | no task has this id |
| `createTask({ title, userId })` | `Promise<Task>` | the title is empty or only spaces, or the user does not exist |
| `completeTask(id)` | `Promise<Task>` | no task has this id |
| `deleteTask(id)` | `Promise<Task>` (the deleted task) | no task has this id |

A short `delay()` makes each operation behave like a real asynchronous database call.

---

## Example Output

This is the output of `npm start`:

```
=== Task Management Backend Demo ===

✅ SUCCESS | Get all tasks: 3 tasks
   - #1 "Learn TypeScript interfaces" [pending] (userId: 1)
   - #2 "Practice async/await" [pending] (userId: 2)
   - #3 "Read about ESM modules" [done] (userId: 1)
✅ SUCCESS | Create a valid task: #4 "Write the README" [pending] (userId: 1)
❌ FAILURE | Create a task with an empty title: Task title must not be empty.
✅ SUCCESS | Get existing task (id 1): #1 "Learn TypeScript interfaces" [pending] (userId: 1)
❌ FAILURE | Get missing task (id 999): Task with id 999 was not found.
✅ SUCCESS | Get tasks of user 1: 3 tasks
   - #1 "Learn TypeScript interfaces" [pending] (userId: 1)
   - #3 "Read about ESM modules" [done] (userId: 1)
   - #4 "Write the README" [pending] (userId: 1)
❌ FAILURE | Get tasks of a missing user (id 99): User with id 99 does not exist.
✅ SUCCESS | Complete task (id 2): #2 "Practice async/await" [done] (userId: 2)
❌ FAILURE | Complete missing task (id 999): Cannot complete: task with id 999 was not found.
✅ SUCCESS | Delete task (id 3): #3 "Read about ESM modules" [done] (userId: 1)
❌ FAILURE | Delete the same task again (id 3): Cannot delete: task with id 3 was not found.
✅ SUCCESS | Get all tasks after changes: 3 tasks
   - #1 "Learn TypeScript interfaces" [pending] (userId: 1)
   - #2 "Practice async/await" [done] (userId: 2)
   - #4 "Write the README" [pending] (userId: 1)

=== Demo finished ===
```

---

## Error-Handling Approach

1. **The service throws.** When an operation cannot succeed (empty title, missing task), it throws an `Error` with a clear message. Because the function is `async`, the thrown error makes the returned Promise **reject**.
2. **The caller catches.** `src/index.ts` runs each operation through a helper called `runStep()`, which uses `try/catch` around `await operation()`.
3. **No false success messages.** The `✅ SUCCESS` line is printed *after* the `await` line, inside the `try` block. If the operation rejects, execution jumps straight to `catch`, so the success line never runs and only `❌ FAILURE` is printed.
4. **The error type is checked.** In strict mode a caught value has type `unknown`. The `getErrorMessage()` helper checks `error instanceof Error` before it reads `.message`, so the code does not need `any`.
5. **There is a final safety net.** `main().catch(...)` reports any unexpected error and sets a non-zero exit code.

---

## Verification

These commands were run on the project (Windows 10, Node.js v24.18.0, npm 11.16.0):

| Command | Result |
|---------|--------|
| `npm install` | Dependencies installed |
| `npm run typecheck` | Passed with no errors (strict mode enabled) |
| `npm run build` | Passed; `dist/` generated |
| `npm start` | Ran; printed the output shown above, exit code 0 |
| `npm run dev` | Started and printed the same demo output |

| `npm test` | 10 tests passed, 0 failed |

The automated tests in `test/taskService.test.ts` check every operation, both success and failure. GitHub Actions runs typecheck, tests and build on every push.

---

## AI Usage Disclosure

This project was built with help from **Claude AI** (Anthropic), used through Claude Code in VS Code. Claude AI assisted with:

- **Project setup:** creating `package.json`, `tsconfig.json` (ESM, `NodeNext`, strict mode), and `.gitignore`.
- **Code generation:** writing the interfaces, the in-memory data, the async task operations, and the demo script.
- **Verification:** running `typecheck`, `build`, `start`, and `dev` and checking the output.
- **Documentation:** writing this README.
- **Explanation:** explaining how the implementation works.

The verification results listed above come from commands that were actually executed while the project was being built.

### Student's role

- Wrote the assignment requirements and constraints given to Claude AI.
- Created the GitHub repository and approved publishing the code.

All code, configuration, verification runs, and documentation in this repository were produced by Claude AI.
