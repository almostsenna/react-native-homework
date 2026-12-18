import { useTodos } from "@/context/TodoContext";
import { KeyboardAvoidingView, Platform } from "react-native";
import { TodoList } from "@/components/TodoList";
import { Header } from "@/components/Header";
import { TodoForm } from "@/components/TodoForm";
import { Screen } from "@/components/Screen";

export default function TasksScreen() {
  const { todos, create, toggle, update, remove } = useTodos();
  const completed = todos?.filter((todo) => todo.isCompleted).length ?? 0;

  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <TodoList
          header={
            <>
              <Header totalCount={todos?.length ?? 0} completedCount={completed} />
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
