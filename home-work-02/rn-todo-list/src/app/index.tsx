import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@/components/Header";
import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";
import { addTodo, deleteTodo, getTodos, toggleTodo, updateTodoText } from "@/services/api";
import { colors } from "@/theme";
import type { Todo } from "@/types";

type Operation = "load" | "refresh" | "save";

const loadError = "Перевірте, чи запущено json-server на порту 3000, і спробуйте ще раз.";

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [pending, setPending] = useState<Operation | null>("load");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestInProgress = useRef(false);

  const run = useCallback(async (operation: Operation, request: () => Promise<void>, message: string) => {
    if (requestInProgress.current) return false;

    requestInProgress.current = true;
    setPending(operation);
    setError(null);
    try {
      await request();
      return true;
    } catch {
      setError(message);
      return false;
    } finally {
      requestInProgress.current = false;
      setPending(null);
    }
  }, []);

  const loadTodos = useCallback((operation: "load" | "refresh" = "load") => {
    return run(operation, async () => {
      setTodos(await getTodos());
      setHasLoaded(true);
    }, loadError);
  }, [run]);

  useEffect(() => {
    void loadTodos();
  }, [loadTodos]);

  function handleAdd(text: string) {
    return run("save", async () => {
      const todo = await addTodo(text);
      setTodos((previous) => [...previous, todo]);
    }, "Не вдалося додати завдання. Спробуйте ще раз.");
  }

  function replaceTodo(updated: Todo) {
    setTodos((previous) => previous.map((todo) => todo.id === updated.id ? updated : todo));
  }

  function handleToggle(id: string, completed: boolean) {
    return run("save", async () => {
      replaceTodo(await toggleTodo(id, completed));
    }, "Не вдалося змінити статус завдання. Спробуйте ще раз.");
  }

  function handleEdit(id: string, text: string) {
    return run("save", async () => {
      replaceTodo(await updateTodoText(id, text));
    }, "Не вдалося зберегти текст завдання. Спробуйте ще раз.");
  }

  function handleDelete(id: string) {
    return run("save", async () => {
      await deleteTodo(id);
      setTodos((previous) => previous.filter((todo) => todo.id !== id));
    }, "Не вдалося видалити завдання. Спробуйте ще раз.");
  }

  const busy = pending !== null;
  const refreshing = pending === "refresh";
  const completedCount = todos.filter((todo) => todo.completed).length;
  const refresh = () => void loadTodos("refresh");

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <Header
          busy={busy}
          completedCount={completedCount}
          onRefresh={refresh}
          refreshing={refreshing}
          totalCount={todos.length}
        />

        {error && (
          <View style={styles.error}>
            <Text accessibilityRole="alert" style={styles.errorText}>{error}</Text>
            {!hasLoaded && (
              <TouchableOpacity accessibilityRole="button" onPress={refresh} style={styles.retry}>
                <Text style={styles.retryText}>Повторити</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        <TodoForm busy={busy || !hasLoaded} onAdd={handleAdd} />

        {hasLoaded && (
          <TodoList
            busy={busy}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onRefresh={refresh}
            onToggle={handleToggle}
            refreshing={refreshing}
            todos={todos}
          />
        )}

        {!hasLoaded && busy && (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.accent} />
            <Text style={styles.loadingText}>Завантаження…</Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingTop: 24,
  },
  error: {
    alignItems: "flex-start",
    backgroundColor: colors.dangerLight,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: colors.danger,
    lineHeight: 20,
  },
  retry: {
    justifyContent: "center",
    minHeight: 44,
  },
  retryText: {
    color: colors.danger,
    fontWeight: "700",
  },
  loading: {
    alignItems: "center",
    gap: 8,
    marginTop: 24,
  },
  loadingText: {
    color: colors.muted,
  },
});
