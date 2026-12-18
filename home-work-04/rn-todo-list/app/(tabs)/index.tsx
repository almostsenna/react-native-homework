import { KeyboardAvoidingView, Platform, Text } from "react-native";
import { useConvexConnectionState, useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { TodoList } from "@/components/TodoList";
import { Header } from "@/components/Header";
import { TodoForm } from "@/components/TodoForm";
import { Screen } from "@/components/Screen";
import { useTheme } from "@/context/ThemeContext";

export default function TasksScreen() {
  const todos = useQuery(api.todos.getTodos);
  const create = useMutation(api.todos.createTodo);
  const toggle = useMutation(api.todos.toggleTodo);
  const update = useMutation(api.todos.updateTodo);
  const remove = useMutation(api.todos.deleteTodo);
  const { isWebSocketConnected, connectionRetries } = useConvexConnectionState();
  const { colors } = useTheme();
  const completed = todos?.filter((todo) => todo.isCompleted).length ?? 0;

  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <TodoList
          header={
            <>
              <Header totalCount={todos?.length ?? 0} completedCount={completed} />
              {!isWebSocketConnected && connectionRetries > 0 && (
                <Text accessibilityRole="alert" style={{ color: colors.danger, marginTop: 12 }}>
                  Зв’язок із Convex перервано. Відновлюємо підключення…
                </Text>
              )}
              <TodoForm onAdd={(text) => create({ text })} />
            </>
          }
          todos={todos}
          onToggle={(id) => toggle({ id })}
          onDelete={(id) => remove({ id })}
          onEdit={(id, text) => update({ id, text })}
        />
      </KeyboardAvoidingView>
    </Screen>
  );
}
