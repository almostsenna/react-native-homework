import { StyleSheet } from "react-native";

export const colors = {
  background: "#EDF5F1",
  surface: "#FFFFFF",
  accent: "#175B48",
  accentLight: "#DCEEE4",
  ink: "#15352D",
  muted: "#486257",
  border: "#CFE1D8",
};

export const sharedStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: 20,
    gap: 12,
  },
  heading: {
    color: colors.ink,
    fontSize: 32,
    fontWeight: "800",
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: "700",
  },
  title: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "700",
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    backgroundColor: colors.accentLight,
    borderRadius: 12,
  },
  emoji: {
    fontSize: 19,
  },
});
