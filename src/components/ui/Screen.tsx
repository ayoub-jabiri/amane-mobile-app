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

/** True for screens inside the tab navigator: the tab bar already handles the bottom inset. */
const TabChromeContext = createContext(false);
export const TabChromeProvider = ({ children }: { children: ReactNode }) => (
  <TabChromeContext value>{children}</TabChromeContext>
);

export interface ScreenProps {
  children: ReactNode;
  /** Pinned at the top, outside the scroll view (usually a `Header`). */
  header?: ReactNode;
  /** Pinned at the bottom (e.g. the wizard's next button). */
  footer?: ReactNode;
  /** Set to false for full-bleed content that manages its own scrolling (chat, lists). */
  scroll?: boolean;
  background?: string;
  contentStyle?: StyleProp<ViewStyle>;
  refreshing?: boolean;
  onRefresh?: () => void;
}

/**
 * Every screen's frame. The footer is laid out (never floating), so CTAs never cover content, at any
 * text size.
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
    <View
      style={[
        styles.flex,
        { backgroundColor: background, paddingTop: insets.top },
        !inTabs && !footer && { paddingBottom: insets.bottom },
      ]}
    >
      {header}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        {body}
        {footer ? (
          <View style={[styles.bottomBar, { paddingBottom: inTabs ? spacing.md : Math.max(insets.bottom, spacing.md) }]}>
            {footer}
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
