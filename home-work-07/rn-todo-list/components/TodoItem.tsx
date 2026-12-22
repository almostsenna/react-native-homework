import { useEffect, useState } from "react";
import Animated, {
  cancelAnimation, clamp, runOnJS, FadeInDown, FadeOutLeft, LinearTransition, useAnimatedStyle, useSharedValue,
  withSequence, withSpring, withTiming,
} from "react-native-reanimated";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/context/ThemeContext";
import { MAX_LENGTH } from "@/lib/tasks";
import type { Todo, TodoId } from "@/types";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { ACTION_WIDTH, releaseAction, TOGGLE_DISTANCE } from "@/lib/swipe";
import { notify } from "./Screen";

export interface TodoActions {
  onToggle: (id: TodoId) => Promise<unknown>;
  onDelete: (id: TodoId) => Promise<unknown>;
  onEdit: (id: TodoId, text: string) => Promise<unknown>;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoActions & { todo: Todo }) {
  const { colors } = useTheme();
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [open, setOpen] = useState(false);
  const translateX = useSharedValue(0);
  const dragging = useSharedValue(false);
  const startX = useSharedValue(0);
  const cardScale = useSharedValue(1);
  const checkScale = useSharedValue(1);
  const itemOpacity = useSharedValue(todo.isCompleted ? 0.55 : 1);

  useEffect(() => {
    checkScale.value = withSequence(
      withSpring(1.25, { damping: 10, stiffness: 300 }),
      withSpring(1, { damping: 12, stiffness: 200 }),
    );
    itemOpacity.value = withTiming(todo.isCompleted ? 0.55 : 1, { duration: 220 });
  }, [todo.isCompleted, checkScale, itemOpacity]);

  const checkStyle = useAnimatedStyle(() => ({ transform: [{ scale: checkScale.value }] }));
  const textStyle = useAnimatedStyle(() => ({ opacity: itemOpacity.value }));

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

  function toggle() {
    void run(() => onToggle(todo._id));
  }

  function closeRow() {
    translateX.value = withSpring(0, { overshootClamping: true });
    setOpen(false);
  }

  function settle(showDelete: boolean) {
    "worklet";
    translateX.value = withSpring(showDelete ? -ACTION_WIDTH : 0, {
      damping: 19, stiffness: 245, overshootClamping: true,
    });
    runOnJS(setOpen)(showDelete);
  }

  const panGesture = Gesture.Pan().enabled(!busy)
    .activeOffsetX([-10, 10])
    .failOffsetY([-10, 10])
    .onStart(() => {
      dragging.value = true;
      cancelAnimation(translateX);
      startX.value = translateX.value;
    })
    .onUpdate((event) => {
      translateX.value = clamp(startX.value + event.translationX, -ACTION_WIDTH - 20, ACTION_WIDTH + 20);
    })
    .onEnd((event, success) => {
      if (!success) return;
      const action = releaseAction(translateX.value, event.velocityX);
      settle(action === "deleteMenu");
      if (action === "toggle") runOnJS(toggle)();
    })
    .onFinalize((_event, success) => {
      if (!success && dragging.value) settle(open);
      dragging.value = false;
    });

  // Чекбокс і олівець обробляють звичайне натискання окремо.
  const doubleTap = Gesture.Tap().enabled(!busy).hitSlop({ left: -48, right: -48 })
    .numberOfTaps(2).maxDuration(250).maxDelay(280).maxDistance(10)
    .onStart(() => {
      cardScale.value = withSequence(withSpring(0.96, { stiffness: 380 }), withSpring(1));
      settle(false);
      runOnJS(toggle)();
    });
  const singleTap = Gesture.Tap().enabled(!busy).maxDistance(10)
    .onStart(() => {
      if (translateX.value < 0) settle(false);
    });
  const gestures = Gesture.Race(panGesture, Gesture.Exclusive(doubleTap, singleTap));
  const slide = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: cardScale.value }],
  }));
  const revealLeft = useAnimatedStyle(() => ({
    opacity: translateX.value >= TOGGLE_DISTANCE ? 1 : clamp(translateX.value / TOGGLE_DISTANCE, 0, 0.8),
  }));
  const revealRight = useAnimatedStyle(() => ({ opacity: translateX.value < 0 ? 1 : 0 }));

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
    <Animated.View style={styles.container}
      entering={FadeInDown.duration(300)} exiting={FadeOutLeft.duration(200)}
      layout={LinearTransition.springify()}>
      <Animated.View pointerEvents="none" style={[styles.action, { left: 0, backgroundColor: colors.success }, revealLeft]}>
        <Ionicons name={todo.isCompleted ? "arrow-undo" : "checkmark-circle"} size={20} color={colors.surface} />
        <Text style={[styles.actionLabel, { color: colors.surface }]}>{todo.isCompleted ? "Повернути" : "Виконано"}</Text>
      </Animated.View>
      <Animated.View style={[styles.action, { right: 0, backgroundColor: colors.danger }, revealRight]}>
        <Pressable disabled={!open || busy} accessibilityRole="button"
          accessibilityLabel={`Видалити: ${todo.text}`} accessible={open} aria-hidden={!open} tabIndex={open ? 0 : -1}
          style={styles.deleteButton} onPress={() => {
            closeRow();
            void run(() => onDelete(todo._id));
          }}>
          <Ionicons name="trash-outline" color={colors.surface} size={20} />
          <Text style={[styles.actionLabel, { color: colors.surface }]}>Видалити</Text>
        </Pressable>
      </Animated.View>
      <GestureDetector gesture={gestures} touchAction="pan-y">
        <Animated.View collapsable={false} style={[card, styles.row, slide]}>
          <Pressable accessibilityLabel={todo.text} accessibilityRole="checkbox" disabled={busy}
            aria-checked={todo.isCompleted} accessibilityState={{ checked: todo.isCompleted, disabled: busy }}
            onPress={open ? closeRow : toggle} style={styles.icon}>
            <Animated.View style={checkStyle}>
              <Ionicons name={todo.isCompleted ? "checkmark-circle" : "ellipse-outline"}
                color={todo.isCompleted ? colors.success : colors.primary} size={25} />
            </Animated.View>
          </Pressable>
          <Animated.Text style={[styles.text, { color: colors.text }, todo.isCompleted && styles.done, textStyle]}>
            {todo.text}
          </Animated.Text>
          <Pressable accessibilityLabel={`Редагувати: ${todo.text}`} accessibilityRole="button"
            disabled={busy} onPress={open ? closeRow : () => setDraft(todo.text)} style={styles.icon}>
            <Ionicons name="pencil-outline" size={18} color={colors.textMuted} />
          </Pressable>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { position: "relative", overflow: "hidden", marginBottom: 9, borderRadius: 17 },
  action: { position: "absolute", top: 0, bottom: 0, width: ACTION_WIDTH + 20, justifyContent: "center", alignItems: "center" },
  deleteButton: { alignItems: "center", justifyContent: "center", alignSelf: "flex-end", height: "100%", width: ACTION_WIDTH },
  actionLabel: { fontFamily: "Heavy", fontSize: 13, marginTop: 2 },
  card: { borderWidth: 1, borderRadius: 17 },
  row: { flexDirection: "row", alignItems: "center", minHeight: 62, paddingHorizontal: 3, gap: 4 },
  icon: { width: 44, minHeight: 46, alignItems: "center", justifyContent: "center" },
  text: { flex: 1, fontFamily: "Bold", fontSize: 15, lineHeight: 21, paddingVertical: 11 },
  done: { textDecorationLine: "line-through" },
  edit: { marginBottom: 9, padding: 12, gap: 10 },
  input: { borderWidth: 1, borderRadius: 11, paddingHorizontal: 10, fontSize: 16, fontFamily: "Medium", minHeight: 46 },
  editActions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: 8 },
  editBtn: { minHeight: 44, justifyContent: "center", paddingHorizontal: 14, borderRadius: 12 },
});
