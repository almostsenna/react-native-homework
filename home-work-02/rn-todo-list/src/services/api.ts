import Constants from "expo-constants";
import { Platform } from "react-native";
import type { Todo } from "@/types";

function getBaseUrl(): string {
  const override = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (override) {
    return override.replace(/\/+$/, "");
  }

  if (Platform.OS === "web") {
    return "http://localhost:3000";
  }

  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const { hostname } = new URL(`http://${hostUri}`);
    if (hostname !== "localhost" && hostname !== "127.0.0.1") {
      return `http://${hostname}:3000`;
    }
  }

  return Platform.OS === "android"
    ? "http://10.0.2.2:3000"
    : "http://localhost:3000";
}

const apiUrl = `${getBaseUrl()}/todos`;
const jsonHeaders = { "Content-Type": "application/json" };

async function request(path = "", options?: RequestInit): Promise<Response> {
  const response = await fetch(apiUrl + path, options);
  if (!response.ok) {
    throw new Error(`json-server: ${response.status}`);
  }
  return response;
}

export async function getTodos(): Promise<Todo[]> {
  const response = await request();
  return response.json();
}

export async function addTodo(text: string): Promise<Todo> {
  const response = await request("", {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify({ text, completed: false, createdAt: Date.now() }),
  });
  return response.json();
}

async function patchTodo(
  id: string,
  changes: Partial<Pick<Todo, "text" | "completed">>,
): Promise<Todo> {
  const response = await request("/" + encodeURIComponent(id), {
    method: "PATCH",
    headers: jsonHeaders,
    body: JSON.stringify(changes),
  });
  return response.json();
}

export function toggleTodo(id: string, completed: boolean): Promise<Todo> {
  return patchTodo(id, { completed });
}

export function updateTodoText(id: string, text: string): Promise<Todo> {
  return patchTodo(id, { text });
}

export async function deleteTodo(id: string): Promise<void> {
  await request("/" + encodeURIComponent(id), { method: "DELETE" });
}
