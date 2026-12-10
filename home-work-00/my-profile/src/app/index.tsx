import { Button, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const interests = ["Мотоцикли", "Формула-1", "TypeScript"];

export default function Index() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <View style={styles.card}>
            <View style={styles.profile}>
              <View style={styles.avatar}>
                <Text style={styles.initial}>О</Text>
              </View>
              <Text accessibilityRole="header" style={styles.name}>Olezhe</Text>
              <Text style={styles.subtitle}>Вінниця · Вивчаю React Native</Text>
            </View>

            <View style={styles.about}>
              <Text style={styles.aboutTitle}>Про мене</Text>
              <Text style={styles.body}>
                Люблю мотоцикли, незвичні автомобілі й електронну музику.
                Вивчаю React Native, щоб створювати власні застосунки для телефона.
              </Text>
            </View>

            <View style={styles.tags}>
              {interests.map((interest) => (
                <View key={interest} style={styles.tag}>
                  <Text style={styles.tagText}>{interest}</Text>
                </View>
              ))}
            </View>

            <View style={styles.actions}>
              <Button
                title="Привітатися"
                color="#2454C6"
                onPress={() => console.log("Привіт! Натиснуто стандартну кнопку Button.")}
              />
              <TouchableOpacity
                accessibilityRole="button"
                activeOpacity={0.7}
                onPress={() => console.log("Натиснуто кастомну кнопку TouchableOpacity.")}
                style={styles.customButton}
              >
                <Text style={styles.customButtonText}>Натиснути кастомну кнопку</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#EDF2F9",
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderColor: "#D9E2F2",
    borderWidth: 1,
    borderRadius: 24,
    padding: 22,
    gap: 20,
  },
  profile: {
    alignItems: "center",
    gap: 6,
  },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    width: 72,
    height: 72,
    marginBottom: 6,
    borderRadius: 36,
    backgroundColor: "#DCE8FF",
  },
  initial: {
    color: "#2454C6",
    fontSize: 30,
    fontWeight: "800",
  },
  name: {
    textAlign: "center",
    color: "#14253C",
    fontSize: 32,
    fontWeight: "800",
  },
  subtitle: {
    textAlign: "center",
    color: "#4B5D78",
    fontSize: 14,
  },
  about: {
    borderTopWidth: 1,
    borderTopColor: "#D9E2F2",
    paddingTop: 16,
    gap: 6,
  },
  aboutTitle: {
    color: "#14253C",
    fontSize: 17,
    fontWeight: "700",
  },
  body: {
    color: "#4B5D78",
    fontSize: 15,
    lineHeight: 22,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    backgroundColor: "#EDF2F9",
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  tagText: {
    color: "#35517D",
    fontSize: 12,
    fontWeight: "600",
  },
  actions: {
    gap: 10,
  },
  customButton: {
    alignItems: "center",
    backgroundColor: "#172E55",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  customButtonText: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
