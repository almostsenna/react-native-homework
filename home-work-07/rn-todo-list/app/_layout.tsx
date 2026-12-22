import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFonts } from "expo-font";
import { Manrope_500Medium } from "@expo-google-fonts/manrope/500Medium";
import { Manrope_700Bold } from "@expo-google-fonts/manrope/700Bold";
import { Manrope_800ExtraBold } from "@expo-google-fonts/manrope/800ExtraBold";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";

const url = process.env.EXPO_PUBLIC_CONVEX_URL;
const client = url && /^https?:\/\//.test(url)
  ? new ConvexReactClient(url, { unsavedChangesWarning: false }) : null;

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
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContent />
    </GestureHandlerRootView>
  );
}

function AppContent() {
  const [loaded, error] = useFonts({
    Medium: Manrope_500Medium, Bold: Manrope_700Bold, Heavy: Manrope_800ExtraBold, ...Ionicons.font,
  });
  if (!loaded && !error) return null;
  if (!client) return (
    <View style={{ flex: 1, padding: 28, justifyContent: "center", backgroundColor: "#F7F7FC" }}>
      <Text style={{ fontFamily: "Heavy", fontSize: 22 }}>Підключіть Convex</Text>
      <Text style={{ marginTop: 12 }}>Додайте EXPO_PUBLIC_CONVEX_URL до .env.local та перезапустіть Expo.</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <ConvexProvider client={client}>
        <ThemeProvider><Navigator /></ThemeProvider>
      </ConvexProvider>
    </SafeAreaProvider>
  );
}
