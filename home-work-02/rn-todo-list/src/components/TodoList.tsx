import { FlatList, RefreshControl, StyleSheet, Text } from "react-native";
import { colors } from "@/theme";
import type { Todo } from "@/types";
import { TodoItem, type TodoActions } from "./TodoItem";

interface TodoListProps extends TodoActions {
  todos: Todo[];
  busy: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export function TodoList({ todos, busy, refreshing, onRefresh, ...actions }: TodoListProps) {
  return (
    <FlatList
      data={todos}
      keyExtractor={(todo) => todo.id}
      renderItem={({ item }) => <TodoItem todo={item} busy={busy} {...actions} />}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={<Text style={styles.empty}>Список порожній. Додайте перше завдання.</Text>}
      refreshControl={
        <RefreshControl
          colors={[colors.accent]}
          onRefresh={onRefresh}
          refreshing={refreshing}
          tintColor={colors.accent}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingBottom: 12,
  },
  empty: {
    color: colors.muted,
    fontSize: 15,
    textAlign: "center",
    marginTop: 26,
  },
});
