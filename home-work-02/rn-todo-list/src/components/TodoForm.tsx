import { useState } from "react";
import { Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { colors, sharedStyles } from "@/theme";

interface TodoFormProps {
  onAdd: (text: string) => Promise<boolean>;
  busy: boolean;
}

export function TodoForm({ onAdd, busy }: TodoFormProps) {
  const [text, setText] = useState("");
  const trimmed = text.trim();

  async function handleSubmit() {
    if (!trimmed || busy) return;

    if (await onAdd(trimmed)) {
      setText("");
      Keyboard.dismiss();
    }
  }

  return (
    <View style={styles.form}>
      <TextInput
        accessibilityLabel="Нове завдання"
        editable={!busy}
        maxLength={120}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        placeholder="Нове завдання"
        placeholderTextColor={colors.muted}
        returnKeyType="done"
        style={[sharedStyles.input, styles.input]}
        value={text}
      />
      <TouchableOpacity
        accessibilityRole="button"
        disabled={busy || !trimmed}
        onPress={handleSubmit}
        style={[sharedStyles.button, (busy || !trimmed) && sharedStyles.disabled]}
      >
        <Text style={sharedStyles.buttonText}>Додати</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    minWidth: 0,
  },
});
