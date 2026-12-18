import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/context/ThemeContext";
import { MAX_LENGTH } from "@/lib/tasks";
import type { Todo, TodoId } from "@/types";
import { confirmAction, notify } from "./Screen";

export interface TodoActions {
  onToggle: (id: TodoId) => Promise<unknown>;
  onDelete: (id: TodoId) => Promise<unknown>;
  onEdit: (id: TodoId, text: string) => Promise<unknown>;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoActions & { todo: Todo }) {
  const { colors } = useTheme();
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<unknown>) {
    if (busy) return;
    setBusy(true);
    try {
      await action();
      setDraft(null);
    } catch {
      notify("Завдання не вдалося змінити. Перевірте список і повторіть спробу.");
    } finally {
      setBusy(false);
    }
  }

  function saveEdit() {
    const text = draft?.trim();
    if (!text || busy) return;
    if (text === todo.text) setDraft(null);
    else void run(() => onEdit(todo._id, text));
  }

  const card = [styles.card, { borderColor: colors.border, backgroundColor: colors.surface }];
  if (draft !== null) {
    return (
      <View style={[card, styles.edit]}>
        <TextInput accessibilityLabel="Змінити текст завдання" autoFocus selectTextOnFocus editable={!busy}
          maxLength={MAX_LENGTH} onChangeText={setDraft} onSubmitEditing={saveEdit}
          returnKeyType="done" style={[styles.input, { color: colors.text, borderColor: colors.primary }]} value={draft} />
        <View style={styles.editActions}>
          <Pressable accessibilityRole="button" disabled={busy} onPress={() => setDraft(null)} style={styles.editBtn}>
            <Text style={{ color: colors.textMuted, fontFamily: "Bold" }}>Скасувати</Text>
          </Pressable>
          <Pressable accessibilityRole="button" disabled={busy || !draft.trim()} onPress={saveEdit}
            style={[styles.editBtn, { backgroundColor: colors.button, opacity: busy || !draft.trim() ? 0.45 : 1 }]}>
            <Text style={{ fontFamily: "Bold", color: "white" }}>Зберегти</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[card, styles.row]}>
      <Pressable accessibilityLabel={todo.text} accessibilityRole="checkbox" disabled={busy}
        accessibilityState={{ checked: todo.isCompleted, disabled: busy }}
        onPress={() => void run(() => onToggle(todo._id))} style={styles.task}>
        <View style={styles.icon}>
          <Ionicons name={todo.isCompleted ? "checkmark-circle" : "ellipse-outline"}
            color={todo.isCompleted ? colors.success : colors.primary} size={25} />
        </View>
        <Text style={[styles.text, { color: colors.text }, todo.isCompleted && styles.done]}>{todo.text}</Text>
      </Pressable>
      <Pressable accessibilityLabel={`Редагувати: ${todo.text}`} accessibilityRole="button"
        disabled={busy} onPress={() => setDraft(todo.text)} style={styles.icon}>
        <Ionicons name="pencil-outline" size={18} color={colors.textMuted} />
      </Pressable>
      <Pressable accessibilityLabel={`Видалити: ${todo.text}`} accessibilityRole="button" disabled={busy}
        onPress={() => confirmAction("Видалити завдання?", todo.text, () => void run(() => onDelete(todo._id)))}
        style={styles.icon}>
        <Ionicons name="trash-outline" color={colors.danger} size={19} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 17, marginBottom: 9 },
  row: { flexDirection: "row", alignItems: "center", minHeight: 62, paddingHorizontal: 5 },
  task: { flex: 1, flexDirection: "row", alignItems: "center", gap: 3 },
  icon: { width: 40, minHeight: 46, alignItems: "center", justifyContent: "center" },
  text: { flex: 1, fontFamily: "Bold", fontSize: 15, lineHeight: 21, paddingVertical: 11 },
  done: { textDecorationLine: "line-through", opacity: 0.55 },
  edit: { padding: 12, gap: 10 },
  input: { borderWidth: 1, borderRadius: 11, paddingHorizontal: 10, fontSize: 16, fontFamily: "Medium", minHeight: 46 },
  editActions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: 8 },
  editBtn: { minHeight: 44, justifyContent: "center", paddingHorizontal: 14, borderRadius: 12 },
});
