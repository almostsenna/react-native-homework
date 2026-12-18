import { useEffect, useState } from "react";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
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

  function ask(all: boolean) {
    const question = all ? "Видалити всі завдання?" : "Видалити виконані завдання?";
    confirmAction(question, "Список зміниться на всіх пристроях. Скасувати дію неможливо.", async () => {
      setBusy(true);
      try {
        const { deletedCount } = all ? await clearAll({}) : await clearCompleted({});
        setResult("Видалено завдань: " + deletedCount);
      } catch {
        notify("Не вдалося очистити список. Спробуйте ще раз.");
      } finally {
        setBusy(false);
      }
    });
  }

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
        <Pressable accessibilityRole="button" disabled={busy || !stats?.completed} onPress={() => ask(false)}
          style={[box, (busy || !stats?.completed) && styles.disabled]}>
          <Ionicons name="checkmark-done" size={24} color={colors.success} />
          <Text style={label}>Видалити виконані</Text>
          <Text style={{ color: colors.textMuted }}>{stats?.completed ?? 0}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" disabled={busy || !stats?.total} onPress={() => ask(true)}
          style={[box, (busy || !stats?.total) && styles.disabled]}>
          <Ionicons name="trash-outline" size={22} color={colors.danger} />
          <Text style={[label, { color: colors.danger }]}>Видалити всі завдання</Text>
          <Text style={{ color: colors.textMuted }}>{stats?.total ?? 0}</Text>
        </Pressable>
        {!!result && <Text accessibilityLiveRegion="polite" style={{ color: colors.success }}>{result}</Text>}
        <Text style={title}>Про застосунок</Text>
        <View style={box}>
          <Image source={require("@/assets/images/icon.png")} style={{ width: 42, height: 42, borderRadius: 12 }} />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.label, { color: colors.text }]}>{Constants.expoConfig?.name ?? "Todo App"}</Text>
            <Text style={{ fontFamily: "Medium", color: colors.textMuted }}>v{Constants.expoConfig?.version} · інтерфейс 5.0 · Convex</Text>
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
  disabled: { opacity: 0.5 },
});
