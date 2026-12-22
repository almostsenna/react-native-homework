import { type PropsWithChildren, type ReactElement } from "react";
import { ActivityIndicator, Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/context/ThemeContext";

export function Screen({ children }: PropsWithChildren) {
  const { colors } = useTheme();
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
}

export function Title({ title, renderHeading }: {
  title: string;
  renderHeading?: (heading: ReactElement) => ReactElement;
}) {
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const date = new Date().toLocaleDateString("uk-UA", {
    day: "numeric", month: "long", weekday: "long",
  });
  const heading = (
    <View>
      <Text style={[styles.date, { color: colors.textMuted }]}>{date.charAt(0).toUpperCase() + date.slice(1)}</Text>
      <Text accessibilityRole="header" style={[styles.h1, { color: colors.text }]}>{title}</Text>
    </View>
  );
  return (
    <View style={styles.title}>
      <View style={{ flex: 1 }}>{renderHeading ? renderHeading(heading) : heading}</View>
      <Pressable accessibilityRole="button" accessibilityLabel={isDarkMode ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
        style={[styles.circle, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={toggleTheme}>
        <Ionicons name={isDarkMode ? "sunny-outline" : "moon-outline"} color={colors.primary} size={21} />
      </Pressable>
    </View>
  );
}

export function Loading() {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: "center", gap: 10, paddingVertical: 38 }}>
      <ActivityIndicator color={colors.primary} />
      <Text style={{ color: colors.textMuted, fontFamily: "Medium" }}>Завантаження…</Text>
    </View>
  );
}

export function notify(message: string) {
  if (Platform.OS === "web") window.alert(message);
  else Alert.alert("Завдання", message);
}

export function confirmAction(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === "web") {
    if (window.confirm(title + "\n" + message)) onConfirm();
  } else {
    Alert.alert(title, message, [
      { text: "Скасувати", style: "cancel" },
      { text: "Видалити", style: "destructive", onPress: onConfirm },
    ]);
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, alignSelf: "center", width: "100%", maxWidth: 600, paddingHorizontal: 20 },
  title: { flexDirection: "row", alignItems: "center", paddingTop: 23, paddingBottom: 18 },
  date: { fontSize: 13, fontFamily: "Bold", marginBottom: 2 },
  h1: { fontFamily: "Heavy", fontSize: 30, letterSpacing: -1 },
  circle: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: "center", justifyContent: "center" },
});
