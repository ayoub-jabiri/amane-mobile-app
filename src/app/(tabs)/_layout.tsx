import { Tabs } from "expo-router/tabs";
import { useTranslation } from "react-i18next";
import { TabBar } from "@/components/navigation/TabBar";
import { TabChromeProvider } from "@/components/ui";
import { colors } from "@/theme";

export default function TabsLayout() {
  const { t } = useTranslation();
  return (
    <TabChromeProvider>
      <Tabs
        tabBar={(props) => <TabBar {...props} />}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.paper }, animation: "fade" }}
      >
        <Tabs.Screen name="index" options={{ title: t("app.tabs.home") }} />
        <Tabs.Screen name="map" options={{ title: t("app.tabs.map") }} />
        <Tabs.Screen name="chat" options={{ title: t("app.tabs.chat") }} />
        <Tabs.Screen name="services" options={{ title: t("app.tabs.services") }} />
        <Tabs.Screen name="more" options={{ title: t("app.tabs.more") }} />
      </Tabs>
    </TabChromeProvider>
  );
}
