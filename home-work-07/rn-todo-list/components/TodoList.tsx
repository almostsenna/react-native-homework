import { useState, type ReactElement } from "react";
import Animated, { LinearTransition } from "react-native-reanimated";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/context/ThemeContext";
import { TodoItem, type TodoActions } from "./TodoItem";
import { Loading } from "./Screen";
import type { Filter, Todo } from "@/types";

const filters = [
  { key: "all", title: "Усі" }, { key: "active", title: "Активні" }, { key: "completed", title: "Виконані" },
] as const;

interface ListProps extends TodoActions {
  todos?: Todo[];
  header: ReactElement;
}

export function TodoList({ todos, header, ...actions }: ListProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const { colors } = useTheme();
  const visible = todos?.filter((t) => filter === "all" || t.isCompleted === (filter === "completed"));
  return (
    <Animated.FlatList
      itemLayoutAnimation={LinearTransition.springify()}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 18 }}
      showsVerticalScrollIndicator={false}
      data={visible ?? []}
      keyExtractor={(t) => t._id}
      renderItem={({ item }) => <TodoItem todo={item} {...actions} />}
      ListHeaderComponent={
        <View>
          {header}
          <View style={styles.filters}>
            {filters.map(({ key, title }) => {
              const selected = filter === key;
              return (
                <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected }}
                  onPress={() => setFilter(key)} style={[styles.filter, selected && { backgroundColor: colors.tint }]}>
                  <Text style={[styles.label, { color: selected ? colors.primary : colors.textMuted }]}>{title}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      }
      ListEmptyComponent={todos === undefined ? <Loading /> : (
        <View style={styles.empty}>
          <Ionicons name="file-tray-outline" size={33} color={colors.primary} />
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            {!todos.length ? "Додайте перше завдання" : filter === "active" ? "Усе виконано!" : "Поки немає виконаних завдань"}
          </Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: "row", alignItems: "center", paddingVertical: 12, gap: 3 },
  filter: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 24 },
  label: { fontSize: 14, fontFamily: "Bold" },
  empty: { paddingTop: 39, alignItems: "center", gap: 10 },
  emptyText: { fontSize: 15, fontFamily: "Medium", textAlign: "center" },
});
