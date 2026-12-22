import { describe, expect, it } from "vitest";
import { convexTest } from "convex-test";
import schema from "../convex/schema";
import { api } from "../convex/_generated/api";

const modules = import.meta.glob("../convex/**/*.ts");
const { getTodos, getStats, createTodo, updateTodo, toggleTodo, deleteTodo, clearAll, clearCompleted } = api.todos;
const setup = () => convexTest(schema, modules);

describe("Завдання у Convex", () => {
  it("порожній список дає 0%, пробіли й задовгий текст відхиляються", async () => {
    const t = setup();
    expect(await t.query(getStats)).toEqual({ total: 0, active: 0, completed: 0, percentage: 0 });
    await expect(t.mutation(createTodo, { text: "  " })).rejects.toThrow();
    await expect(t.mutation(createTodo, { text: "я".repeat(121) })).rejects.toThrow();
  });

  it("редагує текст, зберігає стан і перевіряє ID", async () => {
    const t = setup();
    const id = await t.mutation(createTodo, { text: "  Лекція  " });
    expect((await t.query(getTodos))[0].text).toBe("Лекція");
    await t.mutation(toggleTodo, { id });
    await t.mutation(updateTodo, { id, text: "  Практика " });
    await expect(t.mutation(updateTodo, { id, text: " " })).rejects.toThrow();
    expect((await t.query(getTodos))[0]).toMatchObject({ text: "Практика", isCompleted: true });
    await t.mutation(deleteTodo, { id });
    await expect(t.mutation(toggleTodo, { id })).rejects.toThrow();
    expect(await t.query(getTodos)).toEqual([]);
  });

  it("сортує за датою, округлює відсоток і розділяє дві масові дії", async () => {
    const t = setup();
    await t.run(async (ctx) => {
      for (const i of [3, 1, 2]) {
        await ctx.db.insert("todos", { text: String(i), createdAt: i, isCompleted: i === 2 });
      }
    });
    expect((await t.query(getTodos)).map((t) => t.text)).toEqual(["3", "2", "1"]);
    expect(await t.query(getStats)).toEqual({ total: 3, active: 2, completed: 1, percentage: 33 });
    expect(await t.mutation(clearCompleted)).toEqual({ deletedCount: 1 });
    expect((await t.query(getTodos)).map((t) => t.text)).toEqual(["3", "1"]);
    expect(await t.mutation(clearCompleted)).toEqual({ deletedCount: 0 });
    expect(await t.mutation(clearAll)).toEqual({ deletedCount: 2 });
    expect((await t.query(getStats)).percentage).toBe(0);
  });
});
