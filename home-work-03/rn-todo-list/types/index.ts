export type TodoId = string;
export interface Todo {
  _id: TodoId;
  text: string;
  isCompleted: boolean;
  createdAt: number;
}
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
