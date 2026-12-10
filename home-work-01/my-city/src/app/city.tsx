import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sharedStyles } from "@/theme";

const places = [
  {
    id: "tower",
    icon: "🗼",
    name: "Вежа Артинова",
    description: "Історична водонапірна вежа стоїть на Європейській площі. Це один із символів Вінниці.",
  },
  {
    id: "mury",
    icon: "🧱",
    name: "Вінницькі Мури",
    description: "Оборонні стіни й вежа збереглися від колишнього монастирського комплексу в історичному центрі міста.",
  },
  {
    id: "park",
    icon: "🌳",
    name: "Центральний парк імені Миколи Леонтовича",
    description: "У парку можна прогулятися алеями, а біля головного входу побачити впізнавану білу арку.",
  },
];

export default function City() {
  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={sharedStyles.screen}>
      <FlatList
        data={places}
        keyExtractor={(place) => place.id}
        contentContainerStyle={sharedStyles.content}
        ListHeaderComponent={
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={sharedStyles.heading}>Місця Вінниці</Text>
            <Text style={sharedStyles.body}>
              Від Європейської площі до Центрального парку.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[sharedStyles.card, styles.card]}>
            <View style={sharedStyles.icon}>
              <Text style={sharedStyles.emoji}>{item.icon}</Text>
            </View>
            <View style={styles.description}>
              <Text style={sharedStyles.title}>{item.name}</Text>
              <Text style={sharedStyles.body}>{item.description}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: 6,
    paddingBottom: 6,
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  description: {
    flex: 1,
    gap: 4,
  },
});
