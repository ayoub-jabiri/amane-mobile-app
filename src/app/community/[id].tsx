import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState, type ComponentRef } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, TextInput, View } from "react-native";
import { Field } from "@/components/features/community/Field";
import { FlagButton } from "@/components/features/community/FlagButton";
import { PostCard } from "@/components/features/community/PostCard";
import { relativeTime, writeErrorKind } from "@/components/features/community/format";
import { PressableScale } from "@/components/motion";
import { Card, EmptyState, ErrorState, Header, Icon, IconButton, Screen, Skeleton, Text, Toast } from "@/components/ui";
import { useCommunityThread, useCreateComment } from "@/lib/api/hooks";
import { COMMUNITY_LIMITS, type CommunityComment } from "@/lib/schemas/community";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius, spacing, typography } from "@/theme";
import { startAlign } from "@/theme/rtl";

function CommentItem({ comment, onReply }: { comment: CommunityComment; onReply?: () => void }) {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  return (
    <View style={styles.comment}>
      <View style={styles.meta}>
        <Text variant="smallStrong">{comment.author_alias || t("community.post.anonymous")}</Text>
        <Text variant="small" color={colors.muted}>
          · {relativeTime(comment.created_at, locale)}
        </Text>
      </View>
      <Text selectable>{comment.body}</Text>
      <View style={styles.commentActions}>
        {onReply ? (
          <PressableScale onPress={onReply} accessibilityRole="button" style={styles.replyButton}>
            <Icon name="reply" size={16} color={colors.navy} />
            <Text variant="smallStrong">{t("community.thread.reply")}</Text>
          </PressableScale>
        ) : null}
        <View style={styles.flex} />
        <FlagButton type="comment" id={comment.id} />
      </View>
    </View>
  );
}

/** One story with its supportive messages and one level of replies, plus the pinned form to add a message. */
export default function CommunityThreadScreen() {
  const { t } = useTranslation();
  const { isRTL } = usePreferences();
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = Number(id);
  const validId = Number.isInteger(postId) && postId > 0;
  const query = useCommunityThread(postId);
  const send = useCreateComment(postId);
  const [replyTo, setReplyTo] = useState<{ id: number; alias: string } | null>(null);
  const [alias, setAlias] = useState("");
  const [body, setBody] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const thread = query.data;
  const canSend = body.trim().length >= COMMUNITY_LIMITS.commentMin && !send.isPending;

  const reply = (comment: CommunityComment) => {
    setReplyTo({ id: comment.id, alias: comment.author_alias || t("community.post.anonymous") });
    input.current?.focus();
  };

  const submit = () => {
    if (!canSend) return;
    send.mutate(
      { body: body.trim(), alias: alias.trim() || undefined, parent_id: replyTo?.id },
      {
        onSuccess: () => {
          setBody("");
          setReplyTo(null);
          setToast(t("community.thread.sent"));
        },
      },
    );
  };

  const header = <Header back title={t("community.metaTitle")} />;

  if (!validId || thread === null) {
    return (
      <Screen header={header}>
        <EmptyState
          icon="groups"
          title={t("community.thread.notFound")}
          actionLabel={t("community.thread.backToFeed")}
          onAction={() => router.replace("/community")}
        />
      </Screen>
    );
  }

  if (query.isPending) {
    return (
      <Screen header={header}>
        <View style={styles.loading} accessible accessibilityLabel={t("community.states.loading")}>
          <Skeleton height={220} rounded={radius.lg} />
          <Skeleton height={96} rounded={radius.lg} />
          <Skeleton height={96} rounded={radius.lg} />
        </View>
      </Screen>
    );
  }

  if (!thread) {
    return (
      <Screen header={header}>
        <ErrorState body={t("community.states.error")} onRetry={() => query.refetch()} />
      </Screen>
    );
  }

  const composer = (
    <View style={styles.form}>
      {replyTo ? (
        <View style={styles.replying}>
          <Text variant="smallStrong" style={styles.flex}>
            {t("community.thread.replyingTo", { alias: replyTo.alias })}
          </Text>
          <IconButton icon="close" label={t("community.thread.cancelReply")} variant="plain" size={36} onPress={() => setReplyTo(null)} />
        </View>
      ) : null}
      {body.trim() ? (
        <Field
          label={t("community.thread.aliasPlaceholder")}
          hideLabel
          value={alias}
          onChangeText={setAlias}
          placeholder={t("community.thread.aliasPlaceholder")}
          maxLength={COMMUNITY_LIMITS.alias}
        />
      ) : null}
      <View style={styles.inputRow}>
        <TextInput
          ref={input}
          value={body}
          onChangeText={setBody}
          placeholder={t("community.thread.placeholder")}
          placeholderTextColor={colors.subtle}
          accessibilityLabel={t("community.thread.placeholder")}
          maxLength={COMMUNITY_LIMITS.commentMax}
          multiline
          autoCorrect={false}
          autoComplete="off"
          style={[styles.input, { textAlign: startAlign(isRTL), writingDirection: isRTL ? "rtl" : "ltr" }]}
        />
        <IconButton
          icon="send"
          label={send.isPending ? t("community.thread.sending") : t("community.thread.send")}
          variant="navy"
          disabled={!canSend}
          onPress={submit}
        />
      </View>
      {send.error ? (
        <Text variant="small" color={colors.danger} accessibilityLiveRegion="assertive">
          {t(`community.composer.errors.${writeErrorKind(send.error)}`)}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View style={styles.flex}>
      <Screen header={header} footer={composer} refreshing={query.isRefetching} onRefresh={() => query.refetch()}>
      <PostCard post={thread} full />

      <Text variant="heading" accessibilityRole="header">
        {t("community.thread.commentsTitle")} ({thread.comments_count})
      </Text>
      {thread.comments.length === 0 ? (
        <Card tone="paper" style={styles.outlined}>
          <Text variant="small">{t("community.thread.empty")}</Text>
        </Card>
      ) : null}
      {thread.comments.map((comment) => (
        <Card key={comment.id} tone="white" style={styles.thread}>
          <CommentItem comment={comment} onReply={() => reply(comment)} />
          {comment.replies.length ? (
            <View style={styles.replies}>
              {comment.replies.map((item) => (
                <CommentItem key={item.id} comment={item} />
              ))}
            </View>
          ) : null}
        </Card>
      ))}
      <Text variant="caption" color={colors.muted}>
        {t("community.composer.reminder")}
      </Text>
      </Screen>
      <Toast message={toast} onHide={() => setToast(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  loading: { gap: spacing.md },
  outlined: { borderWidth: 1, borderColor: colors.border },
  thread: { gap: spacing.sm },
  comment: { gap: spacing.xs },
  meta: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: spacing.sm },
  commentActions: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  replyButton: { flexDirection: "row", alignItems: "center", gap: spacing.xs, minHeight: 44 },
  replies: {
    gap: spacing.md,
    paddingStart: spacing.md,
    borderStartWidth: 2,
    borderStartColor: colors.orange,
  },
  form: { gap: spacing.xs, paddingBottom: spacing.xs },
  replying: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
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
});
