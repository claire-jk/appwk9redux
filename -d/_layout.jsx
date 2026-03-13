import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { store } from "../redux/store"; // 請確認 redux 資料夾在 app 的上一層

import { useColorScheme } from "@/hooks/use-color-scheme";
import "react-native-reanimated";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    // 1. 最外層放 Redux Provider，這樣全 App 都能讀取資料
    <Provider store={store}>
      {/* 2. 第二層放主題設定 */}
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme }>
        {/* 3. 所有的路由(Stack)只定義一次 */}
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown }} />
          <Stack.Screen name="index" options={{ title: "Counter App" }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </Provider>
  );
}
