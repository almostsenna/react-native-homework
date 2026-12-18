import type { ConfigContext, ExpoConfig } from "expo/config";

const projectId = "f95be1a8-d7d1-4b16-b438-44161b2a7fe5";
const variants = {
  development: { title: " Dev", suffix: "dev" },
  preview: { title: " Preview", suffix: "preview" },
  production: { title: "", suffix: "" },
};

export default ({ config }: ConfigContext): ExpoConfig => {
  const env: string = process.env.APP_ENV ?? "development";
  if (env !== "development" && env !== "preview" && env !== "production") {
    throw new Error("APP_ENV має дорівнювати development, preview або production.");
  }
  const { title, suffix } = variants[env];
  const identifier = "com.olezhe.rntodolist" + (suffix ? "." + suffix : "");
  const icon = (name: string) => "./assets/images/" +
    (suffix ? "icons/" + name + "-" + suffix : name) + ".png";

  return {
    ...config,
    name: "Todo App" + title,
    slug: "rn-todo-list",
    owner: "olezhes-team",
    version: "4.0.0",
    orientation: "portrait",
    userInterfaceStyle: "automatic",
    scheme: "rntodolist" + (suffix ? "-" + suffix : ""),
    icon: icon("icon"),
    ios: { supportsTablet: true, bundleIdentifier: identifier },
    android: {
      package: identifier,
      adaptiveIcon: {
        foregroundImage: icon("android-icon-foreground"),
        backgroundColor: "#5640CC",
      },
    },
    web: { output: "single", favicon: icon("icon") },
    plugins: [
      "expo-router",
      ["expo-splash-screen", {
        image: "./assets/images/splash-icon.png",
        imageWidth: 160, resizeMode: "contain", backgroundColor: "#5640CC",
      }],
    ],
    updates: {
      url: "https://u.expo.dev/" + projectId,
      checkAutomatically: "ON_LOAD",
      fallbackToCacheTimeout: 0,
    },
    runtimeVersion: { policy: "appVersion" },
    extra: { eas: { projectId }, appEnv: env },
  };
};
