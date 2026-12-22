import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Motion, { runOnJS, useAnimatedStyle, useSharedValue, withSequence, withSpring } from "react-native-reanimated";
import { useTheme } from "@/context/ThemeContext";
import { useEffect, useRef } from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { Landscape } from "./Landscape";
import { Title } from "./Screen";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export function Header({ totalCount, completedCount }: HeaderProps) {
  const { toggleTheme } = useTheme();
  const headerScale = useSharedValue(1);
  const headingStyle = useAnimatedStyle(() => ({ transform: [{ scale: headerScale.value }] }));
  const doubleTapTheme = Gesture.Tap().numberOfTaps(2).maxDuration(250).maxDelay(280).maxDistance(10)
    .onStart(() => {
      headerScale.value = withSequence(
        withSpring(1.07, { damping: 9, stiffness: 280 }),
        withSpring(1, { damping: 12, stiffness: 200 }),
      );
      runOnJS(toggleTheme)();
    });

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(14)).current;
  const counterScale = useRef(new Animated.Value(1)).current;
  const useNativeDriver = Platform.OS !== "web";

  useEffect(() => {
    const intro = Animated.parallel([
      Animated.timing(headerOpacity, { toValue: 1, duration: 380, useNativeDriver }),
      Animated.timing(headerTranslateY, { toValue: 0, duration: 380, useNativeDriver }),
    ]);
    intro.start();
    return () => intro.stop();
  }, [headerOpacity, headerTranslateY, useNativeDriver]);

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(counterScale, { toValue: 1.15, duration: 110, useNativeDriver }),
      Animated.spring(counterScale, { toValue: 1, friction: 5, useNativeDriver }),
    ]);
    pulse.start();
    return () => pulse.stop();
  }, [completedCount, totalCount, counterScale, useNativeDriver]);

  const percent = totalCount ? Math.round(100 * completedCount / totalCount) : 0;
  return (
    <Animated.View style={{ opacity: headerOpacity, transform: [{ translateY: headerTranslateY }] }}>
      <Title title="Мій список" renderHeading={(heading) => (
        <GestureDetector gesture={doubleTapTheme} touchAction="pan-y">
          <Motion.View style={headingStyle} collapsable={false}>
            {heading}
          </Motion.View>
        </GestureDetector>
      )} />
      <View style={styles.hero}>
        <Landscape />
        <Text style={styles.caption}>Виконано</Text>
        <Animated.View style={[styles.counter, { transform: [{ scale: counterScale }] }]} accessibilityLiveRegion="polite">
          <Text style={styles.number}>{completedCount}</Text>
          <Text style={styles.total}>із {totalCount}</Text>
        </Animated.View>
        <View style={styles.row}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${percent}%` }]} />
          </View>
          <Text style={styles.percent}>{percent}%</Text>
        </View>
      </View>
    </Animated.View>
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
