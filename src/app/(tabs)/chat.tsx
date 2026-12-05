import { router } from "expo-router";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import { useTranslation } from "react-i18next";
import { Linking, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { MessageBubble } from "@/components/features/chat/MessageBubble";
import { useChatLocation } from "@/components/features/chat/useChatLocation";
import { useVoiceRecorder, type VoiceStatus } from "@/components/features/chat/useVoiceRecorder";
import { Waveform } from "@/components/features/chat/Waveform";
import { FadeInView, triggerHaptic } from "@/components/motion";
import { Button, Card, Chip, Header, Icon, IconButton, Screen, Text } from "@/components/ui";
import {
  buildChatHistory,
  createId,
  createUserMessage,
  describeChatError,
  validateChatMessage,
  type ChatErrorInfo,
} from "@/lib/api/chat";
import { useSendMessage } from "@/lib/api/hooks";
import {
  CHAT_COUNTER_THRESHOLD,
  CHAT_LOW_ACCURACY_LOCALES,
  CHAT_MAX_LENGTH,
  VOICE_MAX_SECONDS,
  VOICE_WARNING_SECONDS,
} from "@/lib/constants";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius, spacing, typography } from "@/theme";
import { startAlign } from "@/theme/rtl";
import type { ChatMessage } from "@/types";

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Conversation kept in component state only: leaving the app or a restart forgets it. */
export default function ChatScreen() {
  const { t } = useTranslation();
  const { locale, isRTL } = usePreferences();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<(ChatErrorInfo & { message: string }) | null>(null);
  const [cooldown, setCooldown] = useState(0);
  /** The transcribed text, kept so an edited draft can be restored; `null` when not reviewing. */
  const [review, setReview] = useState<string | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const abort = useRef<AbortController | null>(null);
  const send = useSendMessage();
  const location = useChatLocation();
  const voice = useVoiceRecorder((text) => {
    triggerHaptic("success");
    setDraft(text);
    setReview(text);
  });

  useEffect(() => () => abort.current?.abort(), []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const ask = async (raw: string, previous: ChatMessage[] = messages) => {
    const validation = validateChatMessage(raw);
    if (!validation.ok || send.isPending || cooldown > 0) return;
    const userMessage = createUserMessage(validation.message);
    const next = [...previous, userMessage];
    setMessages(next);
    setDraft("");
    setError(null);
    setReview(null);
    abort.current?.abort();
    abort.current = new AbortController();
    try {
      const answer = await send.mutateAsync({
        message: validation.message,
        history: buildChatHistory(previous),
        location: location.location,
        signal: abort.current.signal,
      });
      setMessages((current) => [...current, { id: createId(), role: "assistant", content: answer }]);
    } catch (cause) {
      if (cause instanceof Error && cause.name === "AbortError") return;
      const info = describeChatError(cause);
      setError({ ...info, message: validation.message });
      if (info.cooldown) setCooldown(info.cooldown);
      // The failed question goes back into the field so nothing typed is lost.
      setMessages(previous);
      setDraft(validation.message);
    }
  };

  const startRecording = () => {
    triggerHaptic("light");
    setError(null);
    setReview(null);
    void voice.start();
  };

  const newConversation = () => {
    abort.current?.abort();
    setMessages([]);
    setDraft("");
    setError(null);
    setReview(null);
    void voice.cancel();
  };

  const validation = validateChatMessage(draft);
  const remaining = CHAT_MAX_LENGTH - draft.length;
  const canSend = validation.ok && !send.isPending && cooldown === 0;
  const status = voice.status;
  const busy = status.kind === "requesting" || status.kind === "recording" || status.kind === "transcribing";
  const secondsLeft = Math.max(0, VOICE_MAX_SECONDS - voice.seconds);
  const voiceError = (error: Extract<VoiceStatus, { kind: "error" }>) =>
    error.error === "permissionDenied" ? t("app.chat.micDenied") : t(`chat.voice.errors.${error.error}`, { max: VOICE_MAX_SECONDS });
  const locationNote =
    location.status === "on"
      ? t("chat.location.shared")
      : location.status === "denied"
        ? t("app.chat.locationDenied")
        : location.status === "unavailable"
          ? t("chat.location.errors.unavailable")
          : null;

  const composer = busy ? (
    <View style={styles.voicePanel} accessibilityLiveRegion="polite">
      <Text variant="bodyStrong" align="center">
        {status.kind === "requesting"
          ? t("chat.voice.requesting")
          : status.kind === "recording"
            ? t("app.chat.recordingTitle")
            : t("chat.voice.transcribing")}
      </Text>
      <Waveform active={status.kind === "recording"} />
      {status.kind === "recording" ? (
        <>
          <Text variant="small" color={colors.muted} align="center">
            {t("chat.voice.recording", { time: formatTime(voice.seconds) })}
          </Text>
          {secondsLeft <= VOICE_WARNING_SECONDS ? (
            <Text variant="smallStrong" color={colors.accent} align="center" accessibilityLiveRegion="assertive">
              {t("chat.voice.remaining", { seconds: secondsLeft })}
            </Text>
          ) : null}
          <View style={styles.voiceActions}>
            <Button label={t("chat.voice.cancel")} variant="secondary" size="sm" onPress={() => void voice.cancel()} />
            <Button label={t("chat.voice.stop")} icon="stop" size="sm" onPress={() => void voice.stop()} />
          </View>
        </>
      ) : status.kind === "transcribing" ? (
        <View style={styles.voiceActions}>
          <Button label={t("chat.voice.cancel")} variant="secondary" size="sm" onPress={() => void voice.cancel()} />
        </View>
      ) : null}
      <Text variant="caption" color={colors.muted} align="center">
        {t("chat.voice.privacy")}
      </Text>
    </View>
  ) : status.kind === "error" ? (
    <View style={[styles.voicePanel, styles.voiceError]} accessibilityLiveRegion="assertive">
      <View style={styles.errorHead}>
        <Icon name="warning" color={colors.danger} size={22} />
        <Text variant="bodyStrong" style={styles.flex}>
          {t("app.chat.errorTitle")}
        </Text>
      </View>
      <Text variant="small" color={colors.muted}>
        {voiceError(status)}
      </Text>
      <View style={styles.voiceActions}>
        <Button label={t("app.chat.errorBack")} variant="secondary" size="sm" onPress={voice.dismiss} />
        {status.canOpenSettings ? (
          <Button label={t("app.chat.openSettings")} icon="forward" size="sm" onPress={() => void Linking.openSettings()} />
        ) : (
          <Button label={t("app.common.retry")} icon="mic" size="sm" onPress={startRecording} />
        )}
      </View>
    </View>
  ) : (
      <View style={styles.composer}>
        {review !== null ? (
          <View style={styles.review} accessibilityLiveRegion="polite">
            <Text variant="smallStrong">{t("app.chat.reviewTitle")}</Text>
            <Text variant="caption" color={colors.muted}>
              {t("app.chat.reviewHint")}
            </Text>
            <View style={styles.reviewActions}>
              {draft !== review ? (
                <Chip label={t("app.chat.restore")} role="button" icon="refresh" onPress={() => setDraft(review)} />
              ) : null}
              <Chip
                label={t("app.chat.deleteDraft")}
                role="button"
                icon="trash"
                onPress={() => {
                  setDraft("");
                  setReview(null);
                }}
              />
            </View>
          </View>
        ) : null}
        <View style={styles.inputRow}>
          <TextInput
            ref={input}
            value={draft}
            onChangeText={setDraft}
            placeholder={t("chat.placeholder")}
            placeholderTextColor={colors.subtle}
            accessibilityLabel={t("chat.inputLabel")}
            multiline
            maxLength={CHAT_MAX_LENGTH}
            style={[styles.input, { textAlign: startAlign(isRTL), writingDirection: isRTL ? "rtl" : "ltr" }]}
          />
          {draft.trim() ? (
            <IconButton
              icon="send"
              label={t("chat.send")}
              variant="navy"
              disabled={!canSend}
              onPress={() => void ask(draft)}
            />
          ) : (
            <IconButton icon="mic" label={t("chat.voice.start")} variant="soft" disabled={send.isPending} onPress={startRecording} />
          )}
        </View>
        {remaining <= CHAT_COUNTER_THRESHOLD ? (
          <Text variant="caption" color={remaining < 0 ? colors.danger : colors.muted} align="end">
            {t("chat.counter", { count: draft.length, max: CHAT_MAX_LENGTH })}
          </Text>
        ) : null}
        {cooldown > 0 ? (
          <Text variant="caption" color={colors.accent}>
            {t("chat.cooldown", { seconds: cooldown })}
          </Text>
        ) : null}
        <View style={styles.locationRow}>
          <Chip
            label={
              location.status === "locating"
                ? t("chat.location.locating")
                : location.status === "on"
                  ? t("chat.location.stop")
                  : t("chat.location.share")
            }
            icon="locate"
            role="checkbox"
            selected={location.status === "on"}
            accessibilityHint={t("chat.location.privacy")}
            onPress={location.status === "on" ? location.stop : location.status === "locating" ? undefined : () => void location.share()}
          />
        </View>
        {locationNote ? (
          <Text variant="caption" color={location.status === "on" ? colors.muted : colors.accent} accessibilityLiveRegion="polite">
            {locationNote}
          </Text>
        ) : null}
      </View>
    );

  return (
    <Screen
      scroll={false}
      header={
        <Header
          title={t("chat.windowTitle")}
          end={
            messages.length ? (
              <IconButton icon="refresh" label={t("chat.newConversation")} variant="soft" disabled={busy} onPress={newConversation} />
            ) : undefined
          }
        />
      }
      footer={composer}
    >
      <ScrollView
        ref={scroll}
        style={styles.flex}
        contentContainerStyle={styles.thread}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
        accessibilityLabel={t("chat.conversationLabel")}
      >
        <FadeInView style={styles.intro}>
          <View style={styles.avatar}>
            <Icon name="shield" color={colors.white} size={22} />
          </View>
          <Card style={styles.introCard}>
            <Text variant="bodyStrong">{t("chat.emptyTitle")}</Text>
            <Text color={colors.muted}>{t("app.chat.intro")}</Text>
          </Card>
        </FadeInView>

        {CHAT_LOW_ACCURACY_LOCALES.includes(locale) ? (
          <Card tone="peach">
            <Text variant="small">{t("chat.languageNotice")}</Text>
          </Card>
        ) : null}

        {messages.length === 0 ? (
          <View style={styles.starters}>
            <Text variant="smallStrong" color={colors.muted}>
              {t("chat.startersLabel")}
            </Text>
            {(t("chat.starters", { returnObjects: true })).map((starter) => (
              <Card key={starter} padded={false} onPress={() => void ask(starter)} style={styles.starter}>
                <Text variant="small" style={styles.flex}>
                  {starter}
                </Text>
                <Icon name="arrowForward" size={16} color={colors.accent} />
              </Card>
            ))}
            <Card tone="mint" style={styles.emergency}>
              <Text variant="smallStrong">{t("chat.emergencyTitle")}</Text>
              <Text variant="small" color={colors.muted}>
                {t("chat.emergencyBody")}
              </Text>
              <Button label={t("app.chat.openDirectory")} variant="navy" size="sm" icon="call" onPress={() => router.navigate("/services")} />
            </Card>
          </View>
        ) : null}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {send.isPending ? (
          <View style={styles.typing} accessibilityLiveRegion="polite">
            <Waveform active />
            <Text variant="small" color={colors.muted}>
              {t("chat.typing")}
            </Text>
          </View>
        ) : null}

        {error ? (
          <Card tone="paper" style={styles.errorCard}>
            <View style={styles.errorHead}>
              <Icon name="warning" color={colors.danger} size={20} />
              <Text variant="small" style={styles.flex} accessibilityLiveRegion="assertive">
                {t(`chat.errors.${error.kind}`, { max: CHAT_MAX_LENGTH })}
              </Text>
            </View>
            <View style={styles.voiceActions}>
              <Button
                label={t("chat.retry")}
                size="sm"
                variant="secondary"
                icon="refresh"
                disabled={cooldown > 0}
                onPress={() => void ask(error.message)}
              />
              {error.kind === "unavailable" ? (
                <Button label={t("chat.servicesLink")} size="sm" variant="ghost" onPress={() => router.navigate("/services")} />
              ) : null}
            </View>
          </Card>
        ) : null}

        <Text variant="caption" color={colors.muted} align="center">
          {t("chat.disclaimer")}
        </Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  thread: { padding: spacing.xl, gap: spacing.md },
  intro: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  introCard: { flex: 1, gap: spacing.xs },
  starters: { gap: spacing.sm },
  starter: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 48,
  },
  emergency: { gap: spacing.xs, marginTop: spacing.sm },
  typing: { flexDirection: "row", alignItems: "center", gap: spacing.sm, alignSelf: "flex-start" },
  errorCard: { gap: spacing.sm, borderWidth: 1, borderColor: colors.dangerSoft },
  errorHead: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  composer: { gap: spacing.xs, paddingBottom: spacing.sm },
  inputRow: { flexDirection: "row", alignItems: "flex-end", gap: spacing.sm },
  input: {
    ...typography.body,
    flex: 1,
    minHeight: 48,
    maxHeight: 140,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    color: colors.ink,
  },
  review: { gap: spacing.xxs, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.peach },
  reviewActions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs },
  voicePanel: {
    gap: spacing.sm,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  voiceError: { borderColor: colors.dangerSoft },
  locationRow: { flexDirection: "row" },
  voiceActions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, justifyContent: "center" },
});
