import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from "react";
import { Pressable, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Todo } from "@/types";
import { MAX_LENGTH, statsFor } from "@/lib/tasks";

const storageKey = "@todo_tasks";
type Key = { id: string };
type Input = { text: string };
type Result = Promise<{ deletedCount: number }>;

interface TodoState {
  todos: Todo[];
  stats: ReturnType<typeof statsFor>;
  create: (input: Input) => Result;
  toggle: (input: Key) => Result;
  update: (input: Key & Input) => Result;
  remove: (input: Key) => Result;
  clearCompleted: () => Result;
  clearAll: () => Result;
}

const TodoContext = createContext<TodoState | null>(null);

function clean(text: string) {
  const value = text.trim();
  if (!value || value.length > MAX_LENGTH) throw new Error("Перевірте текст завдання.");
  return value;
}

export function TodoProvider({ children }: PropsWithChildren) {
  const [todos, setTodos] = useState<Todo[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const latest = useRef<Todo[]>([]);
  const queue = useRef(Promise.resolve());

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const saved = await AsyncStorage.getItem(storageKey);
        const rows: unknown = saved ? JSON.parse(saved) : [];
        if (!Array.isArray(rows) || rows.some((r) =>
          !r || typeof r._id !== "string" || typeof r.text !== "string" ||
          typeof r.isCompleted !== "boolean" || typeof r.createdAt !== "number"
        )) throw new Error("Невірний формат списку.");
        if (mounted) {
          latest.current = rows;
          setTodos(rows);
        }
      } catch {
        if (mounted) setFailed(true);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [attempt]);

  // Черга захищає від перезапису при двох швидких натисканнях.
  function change(transform: (items: Todo[]) => Todo[]): Result {
    const operation = queue.current.then(async () => {
      const previous = latest.current;
      const next = transform(previous);
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      latest.current = next;
      setTodos(next);
      return { deletedCount: Math.max(0, previous.length - next.length) };
    });
    queue.current = operation.then(() => {}, () => {});
    return operation;
  }

  if (failed) return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "white" }}>
      <Text>Не вдалося відкрити збережений список.</Text>
      <Pressable onPress={() => { setFailed(false); setAttempt((n) => n + 1); }}>
        <Text style={{ paddingVertical: 16, color: "#5943C9" }}>Повторити</Text>
      </Pressable>
    </View>
  );
  if (todos === null) return null;

  const value: TodoState = {
    todos,
    stats: statsFor(todos),
    create: ({ text }) => change((items) => [{
      _id: Date.now() + "-" + Math.random().toString(36).slice(2),
      text: clean(text), isCompleted: false, createdAt: Date.now(),
    }, ...items]),
    toggle: ({ id }) => change((items) => items.map((t) =>
      t._id === id ? { ...t, isCompleted: !t.isCompleted } : t)),
    update: ({ id, text }) => change((items) => items.map((t) =>
      t._id === id ? { ...t, text: clean(text) } : t)),
    remove: ({ id }) => change((items) => items.filter((t) => t._id !== id)),
    clearCompleted: () => change((items) => items.filter((t) => !t.isCompleted)),
    clearAll: () => change(() => []),
  };
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const state = useContext(TodoContext);
  if (!state) throw new Error("Не знайдено TodoProvider.");
  return state;
}
