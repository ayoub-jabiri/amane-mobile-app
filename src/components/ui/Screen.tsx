import { createContext, use, type ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "@/theme";
import { QuickExitButton } from "./QuickExitButton";

/** True for screens inside the tab navigator: the tab bar already carries Quick Exit and the bottom inset. */
const TabChromeContext = createContext(false);
export const TabChromeProvider = ({ children }: { children: ReactNode }) => (
  <TabChromeContext value>{children}</TabChromeContext>
);

export interface ScreenProps {
  children: ReactNode;
  /** Pinned at the top, outside the scroll view (usually a `Header`). */
  header?: ReactNode;
  /** Pinned at the bottom, above Quick Exit (e.g. the wizard's next button). */
  footer?: ReactNode;
  /** Set to false for full-bleed content that manages its own scrolling (chat, lists). */
  scroll?: boolean;
  background?: string;
  contentStyle?: StyleProp<ViewStyle>;
  refreshing?: boolean;
  onRefresh?: () => void;
}

/**
 * Every screen's frame. The bottom bar is laid out (never floating), so Quick Exit and CTAs each get
 * their own space and nothing is covered, at any text size.
 */
export function Screen({
  children,
  header,
  footer,
  scroll = true,
  background = colors.paper,
  contentStyle,
  refreshing,
  onRefresh,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const inTabs = use(TabChromeContext);

  const body = scroll ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[styles.content, contentStyle]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      refreshControl={
        onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={colors.navy} /> : undefined
      }
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, contentStyle]}>{children}</View>
  );

  return (
    <View style={[styles.flex, { backgroundColor: background, paddingTop: insets.top }]}>
      {header}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        {body}
        {footer || !inTabs ? (
          <View style={[styles.bottomBar, !inTabs && { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
            {footer}
            {inTabs ? null : <QuickExitButton />}
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.lg },
  bottomBar: {
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.paper,
  },
});
