import {
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
  Tajawal_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/tajawal";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, type ErrorBoundaryProps } from "expo-router";
import * as ScreenCapture from "expo-screen-capture";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Platform, Pressable, Text as RNText, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NeutralNotes } from "@/components/features/quick-exit/NeutralNotes";
import { defaultLocale } from "@/lib/i18n";
import i18n from "@/lib/i18n/i18next";
import { bootstrapPreferences, PreferencesProvider, usePreferences, type BootState } from "@/providers/PreferencesProvider";
import { QuickExitProvider, useQuickExit } from "@/providers/QuickExitProvider";
import { colors, fonts, radius, spacing } from "@/theme";

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

/** Nothing is persisted: the cache lives in memory only and is dropped by Quick Exit. */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60_000, gcTime: 10 * 60_000, refetchOnWindowFocus: false },
    mutations: { retry: 0 },
  },
});

/** If a direction reload never happens (e.g. a runtime without reload support), carry on after this. */
const RELOAD_GRACE_MS = 4000;

async function protectAppSwitcher() {
  try {
    if (Platform.OS === "ios") await ScreenCapture.enableAppSwitcherProtectionAsync(0.9);
    // FLAG_SECURE: Android blanks the recents thumbnail (and blocks screenshots) while Amane runs.
    if (Platform.OS === "android") await ScreenCapture.preventScreenCaptureAsync("amane");
  } catch {
    // Unsupported runtime: nothing to protect.
  }
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Tajawal_400Regular,
    Tajawal_500Medium,
    Tajawal_700Bold,
    Tajawal_800ExtraBold,
  });
  const [boot, setBoot] = useState<BootState | null>(null);

  useEffect(() => {
    void protectAppSwitcher();
    bootstrapPreferences()
      .then(setBoot)
      .catch(() => setBoot({ locale: defaultLocale, onboarded: false, reloading: false }));
  }, []);

  useEffect(() => {
    if (!boot?.reloading) return;
    const timer = setTimeout(() => setBoot({ ...boot, reloading: false }), RELOAD_GRACE_MS);
    return () => clearTimeout(timer);
  }, [boot]);

  const ready = (fontsLoaded || !!fontError) && !!boot && !boot.reloading;

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  if (!ready || !boot) return null;

  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <PreferencesProvider initial={boot}>
            <QuickExitProvider>
              <StatusBar style="dark" />
              <AppNavigator />
            </QuickExitProvider>
          </PreferencesProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function AppNavigator() {
  const { exited } = useQuickExit();
  const { onboarded } = usePreferences();

  // Quick Exit: the navigator (and every screen's state) unmounts; only the neutral screen remains.
  if (exited) return <NeutralNotes />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }}>
      <Stack.Protected guard={!onboarded}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Protected guard={onboarded}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="report" options={{ gestureEnabled: false }} />
        <Stack.Screen name="violence/index" />
        <Stack.Screen name="violence/[slug]" />
        <Stack.Screen name="rights" />
        <Stack.Screen name="pathway" />
        <Stack.Screen name="privacy" />
        <Stack.Screen name="sources" />
      </Stack.Protected>
    </Stack>
  );
}

/**
 * Root error boundary. It renders outside the providers, so it only uses plain React Native views and
 * the i18next instance directly.
 */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <View style={styles.error}>
      <RNText style={styles.errorTitle}>{i18n.t("states.errorTitle")}</RNText>
      <RNText style={styles.errorBody}>{i18n.t("states.errorBody")}</RNText>
      <Pressable accessibilityRole="button" onPress={() => void retry()} style={styles.errorButton}>
        <RNText style={styles.errorButtonText}>{i18n.t("states.retry")}</RNText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  error: {
    flex: 1,
    justifyContent: "center",
    gap: spacing.md,
    padding: spacing.xxl,
    backgroundColor: colors.paper,
  },
  errorTitle: { fontFamily: fonts.bold, fontSize: 22, lineHeight: 32, color: colors.navy, textAlign: "center" },
  errorBody: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 25, color: colors.muted, textAlign: "center" },
  errorButton: {
    alignSelf: "center",
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
  },
  errorButtonText: { fontFamily: fonts.bold, fontSize: 16, color: colors.ink },
});
