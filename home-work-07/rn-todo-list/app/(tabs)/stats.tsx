import { useEffect } from "react";
import Animated, { Easing, FadeInDown, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Title, Screen, Loading } from "@/components/Screen";
import { Landscape } from "@/components/Landscape";
import { useTheme } from "@/context/ThemeContext";

export default function StatsScreen() {
  const stats = useQuery(api.todos.getStats);
  const { colors, isDarkMode } = useTheme();
  const router = useRouter();
  const progress = useSharedValue(0);
  const percentage = stats?.percentage ?? 0;

  useEffect(() => {
    progress.value = withTiming(percentage, { duration: 600, easing: Easing.out(Easing.cubic) });
  }, [percentage, progress]);

  const barStyle = useAnimatedStyle(() => ({ width: `${progress.value}%` as const }));
  if (!stats) return <Screen><Title title="Статистика" /><Loading /></Screen>;

  const cards = [
    { title: "Усього завдань", value: stats.total, icon: "layers-outline", color: colors.primary },
    { title: "Активні", value: stats.active, icon: "time-outline", color: isDarkMode ? "#FFC378" : "#A65B0C" },
    { title: "Виконані", value: stats.completed, icon: "checkmark-done-circle-outline", color: colors.success },
    { title: "Прогрес", value: stats.percentage + "%", icon: "trending-up-outline", color: isDarkMode ? "#8DBFFF" : "#2D67BE" },
  ] as const;
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        <Title title="Статистика" />
        <View style={styles.grid}>
          {cards.map((card, index) => (
            <Animated.View key={card.title} entering={FadeInDown.delay(index * 90).duration(350)}
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={[styles.icon, { backgroundColor: card.color + "20" }]}>
                <Ionicons name={card.icon} size={24} color={card.color} />
              </View>
              <Text style={[styles.value, { color: colors.text }]}>{card.value}</Text>
              <Text style={[styles.label, { color: colors.textMuted }]}>{card.title}</Text>
            </Animated.View>
          ))}
        </View>
        <View style={styles.hero}>
          <Landscape />
          <Text style={styles.headline}>{stats.total && stats.active === 0 ? "Усе готово!" : "Виконано"}</Text>
          <Text style={styles.number}>{stats.completed} із {stats.total}</Text>
          <View style={styles.track} accessibilityRole="progressbar"
            accessibilityValue={{ min: 0, max: 100, now: stats.percentage }}>
            <Animated.View style={[styles.fill, barStyle]} />
          </View>
        </View>
        <Pressable style={[styles.link, { backgroundColor: colors.tint }]} onPress={() => router.navigate("/")}
          accessibilityRole="button">
          <Text style={[styles.linkText, { color: colors.primary }]}>До списку завдань</Text>
          <Ionicons name="arrow-forward" color={colors.primary} size={20} />
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: { flexBasis: "45%", flexGrow: 1, borderRadius: 20, borderWidth: 1, padding: 18, minHeight: 152 },
  icon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  value: { fontFamily: "Heavy", fontSize: 32, letterSpacing: -0.8, marginTop: 10 },
  label: { fontFamily: "Bold", fontSize: 14 },
  hero: { padding: 22, minHeight: 150, justifyContent: "center", overflow: "hidden", borderRadius: 22, marginTop: 16, backgroundColor: "#5442B0" },
  headline: { color: "#F2EFFF", fontFamily: "Bold", fontSize: 15 },
  number: { color: "white", fontFamily: "Heavy", fontSize: 32, lineHeight: 49 },
  track: { borderRadius: 8, height: 9, marginTop: 18, backgroundColor: "#FFFFFF52" },
  fill: { height: "100%", backgroundColor: "#FFDF87", borderRadius: 8 },
  link: { marginTop: 16, minHeight: 53, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, borderRadius: 16 },
  linkText: { fontSize: 15, fontFamily: "Bold" },
});
