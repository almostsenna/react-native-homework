import { useState } from "react";
import { Keyboard, Pressable, StyleSheet, TextInput, View } from "react-native";
import Animated, {
  Easing, interpolate, useAnimatedStyle, useSharedValue, withSpring, withTiming,
} from "react-native-reanimated";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/context/ThemeContext";
import { MAX_LENGTH } from "@/lib/tasks";
import { notify } from "./Screen";

export function TodoForm({ onAdd }: { onAdd: (text: string) => Promise<unknown> }) {
  const { colors } = useTheme();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const buttonScale = useSharedValue(1);
  const iconRotation = useSharedValue(0);
  const buttonStyle = useAnimatedStyle(() => ({ transform: [{ scale: buttonScale.value }] }));
  const iconStyle = useAnimatedStyle(() => {
    const degrees = interpolate(iconRotation.value, [0, 1], [0, 180]);
    return { transform: [{ rotate: degrees + "deg" }] };
  });

  async function handleSubmit() {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    try {
      await onAdd(trimmed);
      iconRotation.value = 0;
      iconRotation.value = withTiming(1, { duration: 350, easing: Easing.out(Easing.cubic) });
      setText("");
      Keyboard.dismiss();
    } catch {
      notify("Не вдалося додати завдання. Спробуйте ще раз.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <TextInput
        accessibilityLabel="Нове завдання"
        editable={!busy}
        maxLength={MAX_LENGTH}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        placeholder="Додати завдання…"
        placeholderTextColor={colors.textMuted}
        returnKeyType="done"
        style={[styles.input, { color: colors.text }]}
        value={text}
      />
      <Pressable accessibilityRole="button" accessibilityLabel="Додати завдання"
        onPressIn={() => { buttonScale.value = withSpring(0.92, { damping: 12, stiffness: 260 }); }}
        onPressOut={() => { buttonScale.value = withSpring(1, { damping: 10, stiffness: 180 }); }}
        disabled={busy || !text.trim()} onPress={handleSubmit}>
        <Animated.View style={[styles.button, buttonStyle, { backgroundColor: colors.button, opacity: busy ? 0.6 : 1 }]}>
          <Animated.View style={iconStyle}>
            <Ionicons name="add" size={28} color="white" />
          </Animated.View>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { flexDirection: "row", marginTop: 17, padding: 6, borderWidth: 1, borderRadius: 19, alignItems: "center" },
  input: { flex: 1, minWidth: 0, paddingHorizontal: 11, fontSize: 16, fontFamily: "Medium", minHeight: 44 },
  button: { width: 44, height: 44, justifyContent: "center", alignItems: "center", borderRadius: 14 },
});
