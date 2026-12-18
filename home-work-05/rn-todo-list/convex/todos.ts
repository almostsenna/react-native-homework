import { ConvexError, v } from "convex/values";
import { mutation, query, type MutationCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { MAX_LENGTH, statsFor } from "../lib/tasks";

function validText(text: string) {
  const value = text.trim();
  if (!value) throw new ConvexError("Введіть текст завдання.");
  if (value.length > MAX_LENGTH) throw new ConvexError("Максимум 120 символів.");
  return value;
}

async function findTask(ctx: MutationCtx, id: Id<"todos">) {
  const todo = await ctx.db.get("todos", id);
  if (!todo) throw new ConvexError("Це завдання вже видалено.");
  return todo;
}

export const getTodos = query({
  args: {},
  handler: (ctx) =>
    ctx.db.query("todos").withIndex("by_created_at").order("desc").collect(),
});

export const getStats = query({
  args: {},
  handler: async (ctx) => statsFor(await ctx.db.query("todos").collect()),
});

export const createTodo = mutation({
  args: { text: v.string() },
  handler: (ctx, { text }) => ctx.db.insert("todos", {
    text: validText(text),
    isCompleted: false,
    createdAt: Date.now(),
  }),
});

export const toggleTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    const todo = await findTask(ctx, id);
    await ctx.db.patch("todos", id, { isCompleted: !todo.isCompleted });
  },
});

export const updateTodo = mutation({
  args: { id: v.id("todos"), text: v.string() },
  handler: async (ctx, { id, text }) => {
    await findTask(ctx, id);
    await ctx.db.patch("todos", id, { text: validText(text) });
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    await findTask(ctx, id);
    await ctx.db.delete("todos", id);
  },
});

export const clearCompleted = mutation({
  args: {},
  handler: async (ctx) => {
    const done = await ctx.db.query("todos")
      .withIndex("by_completion", (q) => q.eq("isCompleted", true)).collect();
    for (const todo of done) await ctx.db.delete("todos", todo._id);
    return { deletedCount: done.length };
  },
});

export const clearAll = mutation({
  args: {},
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").collect();
    for (const todo of todos) await ctx.db.delete("todos", todo._id);
    return { deletedCount: todos.length };
  },
});
