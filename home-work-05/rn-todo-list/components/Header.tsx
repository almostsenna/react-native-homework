import { StyleSheet, Text, View } from "react-native";
import { Landscape } from "./Landscape";
import { Title } from "./Screen";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export function Header({ totalCount, completedCount }: HeaderProps) {
  const percent = totalCount ? Math.round(100 * completedCount / totalCount) : 0;
  return (
    <View>
      <Title title="Мої завдання" />
      <View style={styles.hero}>
        <Landscape />
        <Text style={styles.caption}>Виконано</Text>
        <View style={styles.counter} accessibilityLiveRegion="polite">
          <Text style={styles.number}>{completedCount}</Text>
          <Text style={styles.total}>із {totalCount}</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${percent}%` }]} />
          </View>
          <Text style={styles.percent}>{percent}%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { minHeight: 140, justifyContent: "center", padding: 20, overflow: "hidden", borderRadius: 23, backgroundColor: "#5442B0" },
  caption: { fontSize: 14, fontFamily: "Bold", color: "#F2EFFF" },
  counter: { alignSelf: "flex-start", flexDirection: "row", alignItems: "baseline", gap: 8 },
  number: { fontFamily: "Heavy", color: "white", fontSize: 37, lineHeight: 49, letterSpacing: -1 },
  total: { color: "#F6EFFF", fontFamily: "Bold", fontSize: 20 },
  row: { flexDirection: "row", alignItems: "center", marginTop: 7, gap: 10 },
  track: { width: "40%", height: 7, borderRadius: 5, backgroundColor: "#FFFFFF45" },
  fill: { height: "100%", backgroundColor: "#FFDF87", borderRadius: 5 },
  percent: { fontFamily: "Heavy", fontSize: 13, color: "#FFFFFF" },
});
