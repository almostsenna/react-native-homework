import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { colors, sharedStyles } from "@/theme";
import type { Todo } from "@/types";

export interface TodoActions {
  onToggle: (id: string, completed: boolean) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onEdit: (id: string, text: string) => Promise<boolean>;
}

interface TodoItemProps extends TodoActions {
  todo: Todo;
  busy: boolean;
}

export function TodoItem({ todo, busy, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [draft, setDraft] = useState<string | null>(null);

  async function saveEdit() {
    const text = draft?.trim();
    if (!text || busy) return;

    if (text === todo.text || await onEdit(todo.id, text)) {
      setDraft(null);
    }
  }

  if (draft !== null) {
    return (
      <View style={[styles.card, styles.edit]}>
        <TextInput
          accessibilityLabel="Змінити текст завдання"
          autoFocus
          editable={!busy}
          maxLength={120}
          onChangeText={setDraft}
          onSubmitEditing={saveEdit}
          returnKeyType="done"
          style={sharedStyles.input}
          value={draft}
        />
        <View style={styles.editActions}>
          <TouchableOpacity
            accessibilityRole="button"
            disabled={busy}
            onPress={() => setDraft(null)}
            style={styles.cancel}
          >
            <Text style={styles.cancelText}>Скасувати</Text>
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            disabled={busy || !draft.trim()}
            onPress={saveEdit}
            style={[sharedStyles.button, (busy || !draft.trim()) && sharedStyles.disabled]}
          >
            <Text style={sharedStyles.buttonText}>Зберегти</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, styles.row]}>
      <TouchableOpacity
        accessibilityLabel={todo.text}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed, disabled: busy }}
        disabled={busy}
        onPress={() => void onToggle(todo.id, !todo.completed)}
        style={styles.checkboxTarget}
      >
        <View style={[styles.checkbox, todo.completed && styles.checked]}>
          {todo.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
      <Text style={[styles.text, todo.completed && styles.doneText]}>{todo.text}</Text>
      <TouchableOpacity
        accessibilityLabel={`Редагувати: ${todo.text}`}
        accessibilityRole="button"
        disabled={busy}
        onPress={() => setDraft(todo.text)}
        style={[styles.iconButton, busy && sharedStyles.disabled]}
      >
        <Text style={styles.editIcon}>✎</Text>
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityLabel={`Видалити: ${todo.text}`}
        accessibilityRole="button"
        disabled={busy}
        onPress={() => void onDelete(todo.id)}
        style={[styles.iconButton, busy && sharedStyles.disabled]}
      >
        <Text style={styles.deleteIcon}>×</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
    paddingRight: 4,
  },
  text: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 16,
    color: colors.ink,
  },
  doneText: {
    color: colors.muted,
    textDecorationLine: "line-through",
  },
  checkboxTarget: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  checked: {
    backgroundColor: colors.accent,
  },
  checkmark: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: "900",
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  editIcon: {
    fontSize: 20,
    color: colors.accent,
  },
  deleteIcon: {
    fontSize: 25,
    color: colors.danger,
  },
  edit: {
    padding: 10,
    gap: 8,
  },
  editActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 6,
  },
  cancel: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  cancelText: {
    color: colors.accent,
    fontWeight: "700",
  },
});
