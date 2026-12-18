import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFonts } from "expo-font";
import { Manrope_500Medium } from "@expo-google-fonts/manrope/500Medium";
import { Manrope_700Bold } from "@expo-google-fonts/manrope/700Bold";
import { Manrope_800ExtraBold } from "@expo-google-fonts/manrope/800ExtraBold";
import { TodoProvider } from "@/context/TodoContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";

function Navigator() {
  const { colors } = useTheme();
  return (
    <>
      <StatusBar style={colors.statusBarStyle} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Medium: Manrope_500Medium, Bold: Manrope_700Bold, Heavy: Manrope_800ExtraBold, ...Ionicons.font,
  });
  if (!loaded && !error) return null;
  return (
    <SafeAreaProvider>
      <TodoProvider>
        <ThemeProvider><Navigator /></ThemeProvider>
      </TodoProvider>
    </SafeAreaProvider>
  );
}
