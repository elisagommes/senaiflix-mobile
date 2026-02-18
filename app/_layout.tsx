import { Stack } from "expo-router";

//arquivo de configuração de navegação
export default function RootLayout() {
  return <Stack screenOptions={{headerShown: false}} />;
}
