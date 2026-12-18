import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";

const screens = [
  { name: "index", title: "Завдання", icon: "checkbox-outline", active: "checkbox" },
  { name: "stats", title: "Статистика", icon: "stats-chart-outline", active: "stats-chart" },
  { name: "settings", title: "Налаштування", icon: "settings-outline", active: "settings" },
] as const;

export default function TabLayout() {
  const { colors } = useTheme();
  const inset = useSafeAreaInsets();
  const bottom = Math.max(inset.bottom, 9);
  return (
    <Tabs screenOptions={{
      headerShown: false,
      sceneStyle: { backgroundColor: colors.bg },
      tabBarHideOnKeyboard: true,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarLabelStyle: { fontFamily: "Bold", fontSize: 11.5 },
      tabBarStyle: {
        height: 59 + bottom, paddingBottom: bottom, paddingTop: 7, elevation: 0,
        backgroundColor: colors.surface, borderTopColor: colors.border,
      },
    }}>
      {screens.map(({ name, title, active, icon }) => (
        <Tabs.Screen key={name} name={name} options={{
          title,
          tabBarIcon: ({ focused }) => <Ionicons color={focused ? colors.primary : colors.textMuted} name={focused ? active : icon} size={23} />,
        }} />
      ))}
    </Tabs>
  );
}
