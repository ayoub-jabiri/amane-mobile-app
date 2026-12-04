import { Stack } from "expo-router";
import { ReportDraftProvider } from "@/components/features/report/ReportDraft";
import { colors } from "@/theme";

export default function ReportLayout() {
  return (
    <ReportDraftProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="type" />
        <Stack.Screen name="time" />
        <Stack.Screen name="review" />
        <Stack.Screen name="done" options={{ gestureEnabled: false, animation: "fade" }} />
      </Stack>
    </ReportDraftProvider>
  );
}
