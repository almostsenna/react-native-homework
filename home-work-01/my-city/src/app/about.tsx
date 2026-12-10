import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, sharedStyles } from "@/theme";

const interests = [
  { icon: "💻", title: "TypeScript і React" },
  { icon: "🗃️", title: "C# і SQL" },
  { icon: "🏍️", title: "Мотоцикли" },
  { icon: "🏁", title: "Формула-1" },
];

export default function About() {
  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={sharedStyles.screen}>
      <ScrollView contentContainerStyle={sharedStyles.content}>
        <View style={[sharedStyles.card, styles.profile]}>
          <View accessibilityLabel="Аватар із літерою О" style={styles.avatar}>
            <Text style={styles.initial}>О</Text>
          </View>
          <View style={styles.identity}>
            <Text accessibilityRole="header" style={sharedStyles.heading}>Olezhe</Text>
            <Text style={sharedStyles.body}>@almostsenna</Text>
          </View>
          <Text style={sharedStyles.body}>
            Я з Вінниці й навчаюся програмування. У вільний час їжджу на мотоциклі,
            стежу за Формулою-1 і слухаю електронну музику. Почав вивчати React Native,
            щоб створювати мобільні застосунки на TypeScript. Хочу зібрати власний
            навігатор, який допомагатиме, коли зникає GPS.
          </Text>
        </View>

        <Text accessibilityRole="header" style={sharedStyles.sectionTitle}>Навички й інтереси</Text>
        {interests.map(({ icon, title }) => (
          <View key={title} style={[sharedStyles.card, styles.interest]}>
            <View style={sharedStyles.icon}>
              <Text style={sharedStyles.emoji}>{icon}</Text>
            </View>
            <Text style={sharedStyles.title}>{title}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  profile: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 14,
    padding: 18,
  },
  identity: {
    flex: 1,
  },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accent,
  },
  initial: {
    color: colors.surface,
    fontSize: 27,
    fontWeight: "700",
  },
  interest: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
