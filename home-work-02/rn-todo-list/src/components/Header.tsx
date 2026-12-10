import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, sharedStyles } from "@/theme";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
  busy: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export function Header({ totalCount, completedCount, busy, refreshing, onRefresh }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text accessibilityRole="header" style={styles.title}>Мої завдання</Text>
        <Text accessibilityLiveRegion="polite" style={styles.count}>
          Виконано {completedCount} із {totalCount}
        </Text>
      </View>
      <TouchableOpacity
        accessibilityRole="button"
        disabled={busy}
        onPress={onRefresh}
        style={[styles.refresh, busy && sharedStyles.disabled]}
      >
        <Text style={styles.refreshText}>{refreshing ? "Оновлення…" : "Оновити"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },
  summary: {
    flex: 1,
    minWidth: 180,
    gap: 4,
  },
  title: {
    color: colors.ink,
    fontSize: 30,
    fontWeight: "800",
  },
  count: {
    color: colors.muted,
    fontSize: 15,
  },
  refresh: {
    minHeight: 44,
    justifyContent: "center",
    backgroundColor: colors.accentLight,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  refreshText: {
    color: colors.accent,
    fontWeight: "700",
  },
});
