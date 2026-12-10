import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, sharedStyles } from "@/theme";

export default function Index() {
  return (
    <SafeAreaView style={sharedStyles.screen}>
      <ScrollView contentContainerStyle={[sharedStyles.content, styles.content]}>
        <View style={styles.hero}>
          <Text accessibilityRole="header" style={styles.heading}>Вінниця</Text>
          <Text style={styles.lead}>Моє рідне місто й кілька слів про мене.</Text>
        </View>

        <Link href="/city" asChild>
          <Pressable style={({ pressed }) => [sharedStyles.card, styles.link, pressed && styles.pressed]}>
            <View style={sharedStyles.icon}>
              <Text style={sharedStyles.emoji}>🏙️</Text>
            </View>
            <View style={styles.linkText}>
              <Text style={sharedStyles.title}>Моє місто</Text>
              <Text style={sharedStyles.body}>Три визначні місця Вінниці</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </Link>

        <Link href="/about" asChild>
          <Pressable style={({ pressed }) => [sharedStyles.card, styles.link, pressed && styles.pressed]}>
            <View style={sharedStyles.icon}>
              <Text style={sharedStyles.emoji}>👋</Text>
            </View>
            <View style={styles.linkText}>
              <Text style={sharedStyles.title}>Про мене</Text>
              <Text style={sharedStyles.body}>Чим цікавлюся і що вивчаю</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 30,
  },
  hero: {
    backgroundColor: colors.accent,
    borderRadius: 20,
    marginBottom: 8,
    padding: 22,
    gap: 8,
  },
  heading: {
    color: colors.surface,
    fontSize: 36,
    fontWeight: "800",
  },
  lead: {
    color: colors.accentLight,
    fontSize: 16,
    lineHeight: 23,
  },
  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  linkText: {
    flex: 1,
  },
  arrow: {
    color: colors.accent,
    fontSize: 28,
  },
  pressed: {
    backgroundColor: colors.accentLight,
  },
});
