import type { Doc, Id } from "@/convex/_generated/dataModel";

export type Todo = Doc<"todos">;
export type TodoId = Id<"todos">;
export type Filter = "all" | "active" | "completed";

export interface ThemeColors {
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  tint: string;
  button: string;
  success: string;
  danger: string;
  statusBarStyle: "light" | "dark";
}
