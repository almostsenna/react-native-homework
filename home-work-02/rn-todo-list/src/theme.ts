import { StyleSheet } from "react-native";

export const colors = {
  background: "#F2F1FA",
  surface: "#FFFFFF",
  ink: "#21213C",
  muted: "#575773",
  border: "#DEDEEC",
  accent: "#5140B5",
  accentLight: "#ECE8FC",
  danger: "#A52541",
  dangerLight: "#FCECF0",
};

export const sharedStyles = StyleSheet.create({
  input: {
    minHeight: 44,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.ink,
    backgroundColor: colors.surface,
    fontSize: 16,
  },
  button: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.accent,
  },
  buttonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: "700",
  },
  disabled: {
    opacity: 0.45,
  },
});
