import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from "react";
import { Alert, Platform } from "react-native";
import type { ThemeColors } from "@/types";

const key = "@todo_theme_mode";
const lightColors: ThemeColors = {
  bg: "#F7F7FC", surface: "#FFFFFF", text: "#201D37", textMuted: "#686981",
  border: "#E5E4EF", primary: "#5943C9", button: "#6145DA", tint: "#EBE7FF",
  success: "#16816C", danger: "#BD3854", statusBarStyle: "dark",
};
const darkColors: ThemeColors = {
  bg: "#12121E", surface: "#1F2032", text: "#F6F5FF", textMuted: "#B1B1C9",
  border: "#34354C", primary: "#BCACFF", button: "#7252E4", tint: "#39305C",
  success: "#72DDC2", danger: "#FF92A7", statusBarStyle: "light",
};
type Theme = { colors: ThemeColors; isDarkMode: boolean; toggleTheme: () => void };
const ThemeContext = createContext<Theme | null>(null);

function warn() {
  const message = "Не вдалося відкрити пам’ять пристрою. Вибір теми може не зберегтися.";
  if (Platform.OS === "web") window.alert(message);
  else Alert.alert("Тема", message);
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [dark, setDark] = useState<boolean | null>(null);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(key).then(
      (mode) => { if (mounted) setDark(mode === "dark"); },
      () => { if (mounted) { setDark(false); warn(); } },
    );
    return () => { mounted = false; };
  }, []);
  if (dark === null) return null;

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    queue.current = queue.current
      .then(() => AsyncStorage.setItem(key, next ? "dark" : "light"))
      .catch(warn);
  }
  return (
    <ThemeContext.Provider value={{ colors: dark ? darkColors : lightColors, isDarkMode: dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("Не знайдено ThemeProvider.");
  return context;
}
