import { useCallback, useEffect, useState } from "react";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect } from "expo-router";
import Constants from "expo-constants";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { confirmAction, notify, Screen, Title } from "@/components/Screen";
import { useTheme } from "@/context/ThemeContext";

export default function SettingsScreen() {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const stats = useQuery(api.todos.getStats);
  const clearCompleted = useMutation(api.todos.clearCompleted);
  const clearAll = useMutation(api.todos.clearAll);
  const [busy, setBusy] = useState(false);
  const [confirmAll, setConfirmAll] = useState(false);
  const [result, setResult] = useState("");
  const box = [styles.box, { backgroundColor: colors.surface, borderColor: colors.border }];
  const title = [styles.section, { color: colors.textMuted }];
  const label = [styles.label, { color: colors.text }];

  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  useEffect(() => {
    rotation.value = 0;
    rotation.value = withTiming(360, { duration: 460 });
    scale.value = withSequence(withSpring(1.25), withSpring(1));
  }, [isDarkMode, rotation, scale]);

  const themeIcon = useAnimatedStyle(() => ({
    transform: [{ rotate: rotation.value + "deg" }, { scale: scale.value }],
  }));

  const holdScale = useSharedValue(1);
  const progress = useSharedValue(0);
  const canClear = !busy && !!stats?.total;

  // Після зміни вкладки або кількості завдань потрібне нове утримання.
  useFocusEffect(useCallback(() => {
    return () => setConfirmAll(false);
  }, [stats?.total]));

  async function clear(all: boolean) {
    if (!canClear) return;
    setConfirmAll(false);
    setBusy(true);
    try {
      const { deletedCount } = all ? await clearAll({}) : await clearCompleted({});
      setResult("Видалено завдань: " + deletedCount);
    } catch {
      notify("Не вдалося очистити список. Спробуйте ще раз.");
    } finally {
      setBusy(false);
    }
  }

  function handleClearAll() {
    setResult("");
    setConfirmAll(true);
  }

  const longPressGesture = Gesture.LongPress().enabled(canClear && !confirmAll)
    .minDuration(1200).maxDistance(14)
    .onBegin(() => {
      holdScale.value = withTiming(0.95, { duration: 1200 });
      progress.value = withTiming(1, { duration: 1200, easing: Easing.linear });
    })
    .onStart(() => {
      holdScale.value = withSpring(1.04);
      runOnJS(handleClearAll)();
    })
    .onFinalize(() => {
      holdScale.value = withSpring(1);
      progress.value = withTiming(0, { duration: 200 });
    });

  const holdStyle = useAnimatedStyle(() => ({ transform: [{ scale: holdScale.value }] }));
  const barStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Title title="Налаштування" />
        <Text style={title}>Оформлення</Text>
        <View style={box}>
          <Animated.View style={themeIcon}>
            <Ionicons name={isDarkMode ? "moon" : "sunny"} size={23} color={isDarkMode ? colors.primary : "#C87A07"} />
          </Animated.View>
          <Text style={label}>{isDarkMode ? "Темна тема" : "Світла тема"}</Text>
          <Switch accessibilityLabel="Темна тема" value={isDarkMode} onValueChange={toggleTheme}
            trackColor={{ true: colors.button, false: colors.border }} />
        </View>
        <Text style={title}>Керування списком</Text>
        <Pressable accessibilityRole="button" disabled={busy || confirmAll || !stats?.completed} onPress={() => confirmAction(
          "Видалити виконані завдання?", "Зміни побачать усі учасники списку.", () => void clear(false),
        )}
          style={[box, (busy || confirmAll || !stats?.completed) && styles.disabled]}>
          <Ionicons name="checkmark-done" size={24} color={colors.success} />
          <Text style={label}>Видалити виконані</Text>
          <Text style={{ color: colors.textMuted }}>{stats?.completed ?? 0}</Text>
        </Pressable>
        <GestureDetector gesture={longPressGesture} touchAction="pan-y" enableContextMenu={false}>
          <Animated.View collapsable={false} accessibilityRole="button" accessibilityLabel="Видалити всі завдання"
            accessibilityHint="Утримуйте 1,2 секунди, потім підтвердьте видалення"
            accessibilityState={{ disabled: !canClear || confirmAll }}
            style={[box, styles.hold, holdStyle, !canClear && styles.disabled]}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={[styles.label, { color: colors.danger }]}>Видалити всі завдання</Text>
              <Text style={{ fontFamily: "Medium", fontSize: 13, color: colors.textMuted }}>Утримуйте 1,2 с, потім підтвердьте</Text>
            </View>
            <Text style={{ color: colors.textMuted }}>{stats?.total ?? 0}</Text>
            <Animated.View style={[styles.bar, { backgroundColor: colors.danger }, barStyle]} />
          </Animated.View>
        </GestureDetector>
        {confirmAll && canClear && (
          <View style={[box, styles.confirm]}>
            <Text style={label}>Очистити список для всіх?</Text>
            <Text style={[styles.warning, { color: colors.textMuted }]}>Відновити завдання буде неможливо.</Text>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <Pressable accessibilityRole="button" style={[styles.choice, { backgroundColor: colors.tint }]}
                onPress={() => setConfirmAll(false)}>
                <Text style={[styles.choiceText, { color: colors.primary }]}>Скасувати</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={[styles.choice, { backgroundColor: colors.danger }]}
                onPress={() => void clear(true)}>
                <Text style={[styles.choiceText, { color: colors.surface }]}>Видалити все</Text>
              </Pressable>
            </View>
          </View>
        )}
        {!!result && <Text accessibilityLiveRegion="polite" style={{ color: colors.success }}>{result}</Text>}
        <Text style={title}>Про застосунок</Text>
        <View style={box}>
          <Image source={require("@/assets/images/icon.png")} style={{ width: 42, height: 42, borderRadius: 12 }} />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.label, { color: colors.text }]}>{Constants.expoConfig?.name ?? "Todo App"}</Text>
            <Text style={{ fontFamily: "Medium", color: colors.textMuted }}>v{Constants.expoConfig?.version} · Convex</Text>
          </View>
        </View>
        <Text style={[styles.hint, { color: colors.textMuted }]}>
          Спільний навчальний список. Усі, хто має доступ до цієї бази Convex, можуть бачити й змінювати завдання.
        </Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 14, fontFamily: "Bold", marginTop: 18, marginBottom: 10 },
  box: { flexDirection: "row", gap: 13, alignItems: "center", padding: 16, minHeight: 64, borderWidth: 1, borderRadius: 17, marginBottom: 10 },
  label: { fontSize: 15, fontFamily: "Bold", flexShrink: 1, flexGrow: 1 },
  hint: { fontSize: 13, fontFamily: "Medium", lineHeight: 20, paddingHorizontal: 5 },
  hold: { position: "relative", overflow: "hidden", minHeight: 84 },
  bar: { position: "absolute", height: 6, bottom: 0, left: 0, borderRadius: 3 },
  confirm: { flexDirection: "column", alignItems: "stretch", gap: 6 },
  choice: { alignItems: "center", justifyContent: "center", borderRadius: 12, flex: 1, minHeight: 44 },
  choiceText: { fontFamily: "Bold", fontSize: 14 },
  warning: { fontFamily: "Medium", marginBottom: 6, fontSize: 13 },
  disabled: { opacity: 0.5 },
});
