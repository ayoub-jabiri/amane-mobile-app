import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { GestureDetector, GestureHandlerRootView, usePanGesture } from "react-native-gesture-handler";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";
import { SheetTransition, useBackdropStyle } from "@/components/motion";
import { colors, radius, spacing } from "@/theme";
import { IconButton } from "./IconButton";
import { Text } from "./Text";

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Pinned under the scrolling content (e.g. a primary action). */
  footer?: ReactNode;
}

const DISMISS_DISTANCE = 110;
const DISMISS_VELOCITY = 900;

/**
 * Modal sheet: slides up, dims the screen, closes on the backdrop, the close button, Android back or a
 * downward drag on the handle.
 */
export function BottomSheet({ visible, onClose, title, children, footer }: BottomSheetProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const drag = useSharedValue(0);
  const backdropStyle = useBackdropStyle(visible);

  if (visible && !mounted) setMounted(true);

  const pan = usePanGesture({
    activeOffsetY: 6,
    onUpdate: (event) => {
      "worklet";
      drag.value = Math.max(0, event.translationY);
    },
    onDeactivate: (event) => {
      "worklet";
      // The parent decides: if it keeps the sheet open (e.g. "keep writing?"), it springs back.
      if (event.translationY > DISMISS_DISTANCE || event.velocityY > DISMISS_VELOCITY) scheduleOnRN(onClose);
      drag.value = withSpring(0, { damping: 20 });
    },
  });

  if (!mounted) return null;

  return (
    <Modal
      transparent
      visible
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <GestureHandlerRootView style={styles.flex}>
        <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={t("app.common.close")}
          />
        </Animated.View>
        <SheetTransition
          visible={visible}
          dragOffset={drag}
          onHidden={() => {
            drag.value = 0;
            setMounted(false);
          }}
          style={[styles.sheet, { maxHeight: height * 0.88, paddingBottom: Math.max(insets.bottom, spacing.lg) }]}
        >
          <View accessibilityViewIsModal style={styles.inner}>
            <GestureDetector gesture={pan}>
              <View style={styles.grabArea}>
                <View style={styles.handle} />
                <View style={styles.header}>
                  <Text variant="heading" style={styles.title} accessibilityRole="header">
                    {title}
                  </Text>
                  <IconButton icon="close" label={t("app.common.close")} onPress={onClose} variant="soft" />
                </View>
              </View>
            </GestureDetector>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {children}
            </ScrollView>
            {footer ? <View style={styles.footer}>{footer}</View> : null}
          </View>
        </SheetTransition>
        </KeyboardAvoidingView>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  root: { flex: 1, justifyContent: "flex-end" },
  backdrop: { backgroundColor: colors.overlay },
  sheet: {
    backgroundColor: colors.paper,
    borderTopStartRadius: radius.xl,
    borderTopEndRadius: radius.xl,
  },
  inner: { flexShrink: 1 },
  grabArea: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  handle: {
    alignSelf: "center",
    width: 44,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    marginBottom: spacing.sm,
  },
  header: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingBottom: spacing.sm },
  title: { flex: 1 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, gap: spacing.md },
  footer: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
});
