import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, StyleSheet, View } from "react-native";
import { BottomSheet, Button, Chip, Icon, Text } from "@/components/ui";
import { useCreatePost } from "@/lib/api/hooks";
import { COMMUNITY_LIMITS, communityCategories, type CommunityCategory, type CommunityPost } from "@/lib/schemas/community";
import { colors, radius, spacing } from "@/theme";
import { Field } from "./Field";
import { writeErrorKind } from "./format";

interface ComposerProps {
  visible: boolean;
  onClose: () => void;
  /** Called with the saved story; `visible` is false when posts wait for a moderator (pre-moderation). */
  onPosted: (post: CommunityPost, visible: boolean) => void;
}

/** The "Share my story" sheet: type, optional nickname and title, the story, and the safety reminder. */
export function Composer({ visible, onClose, onPosted }: ComposerProps) {
  const { t } = useTranslation();
  const create = useCreatePost();
  const [category, setCategory] = useState<CommunityCategory>("experience");
  const [alias, setAlias] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const length = body.trim().length;
  const tooShort = length < COMMUNITY_LIMITS.postMin;
  const dirty = Boolean(alias.trim() || title.trim() || body.trim());

  const reset = () => {
    setCategory("experience");
    setAlias("");
    setTitle("");
    setBody("");
    create.reset();
  };

  // Nothing is saved as a draft: closing with text asks first, so a story is never lost by accident.
  const close = () => {
    if (create.isPending) return;
    if (!dirty) {
      onClose();
      return;
    }
    Alert.alert(t("app.community.discardTitle"), t("app.community.discardBody"), [
      { text: t("app.community.keepWriting"), style: "cancel" },
      {
        text: t("app.community.discardConfirm"),
        style: "destructive",
        onPress: () => {
          reset();
          onClose();
        },
      },
    ]);
  };

  const submit = () => {
    if (tooShort || create.isPending) return;
    create.mutate(
      { category, alias: alias.trim() || undefined, title: title.trim() || undefined, body: body.trim() },
      {
        onSuccess: (post) => {
          reset();
          onPosted(post, post.status !== "pending");
        },
      },
    );
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={close}
      title={t("community.composer.title")}
      footer={
        <View style={styles.actions}>
          <Button label={t("community.composer.cancel")} variant="secondary" onPress={close} disabled={create.isPending} style={styles.flex} />
          <Button
            label={create.isPending ? t("community.composer.submitting") : t("community.composer.submit")}
            icon="send"
            loading={create.isPending}
            disabled={tooShort || create.isPending}
            onPress={submit}
            style={styles.flex}
          />
        </View>
      }
    >
      <View style={styles.reminder}>
        <Icon name="shield" size={20} color={colors.navy} />
        <Text variant="small" style={styles.flex}>
          {t("community.composer.reminder")}
        </Text>
      </View>

      <Text variant="smallStrong">{t("community.composer.category")}</Text>
      <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel={t("community.composer.category")}>
        {communityCategories.map((value) => (
          <Chip
            key={value}
            label={t(`community.categories.${value}`)}
            role="radio"
            selected={category === value}
            onPress={() => setCategory(value)}
          />
        ))}
      </View>

      <Field
        label={t("community.composer.alias")}
        value={alias}
        onChangeText={setAlias}
        placeholder={t("community.composer.aliasPlaceholder")}
        help={t("community.composer.aliasHelp")}
        maxLength={COMMUNITY_LIMITS.alias}
      />
      <Field label={t("community.composer.titleField")} value={title} onChangeText={setTitle} maxLength={COMMUNITY_LIMITS.title} />
      <Field
        label={t("community.composer.body")}
        value={body}
        onChangeText={setBody}
        placeholder={t("community.composer.bodyPlaceholder")}
        maxLength={COMMUNITY_LIMITS.postMax}
        multiline
        rows={7}
      />
      <Text variant="caption" color={colors.muted} align="end">
        {t("community.composer.counter", { count: body.length, max: COMMUNITY_LIMITS.postMax })}
      </Text>

      {create.error ? (
        <Text variant="small" color={colors.danger} accessibilityLiveRegion="assertive" style={styles.error}>
          {t(`community.composer.errors.${writeErrorKind(create.error)}`)}
        </Text>
      ) : length > 0 && tooShort ? (
        <Text variant="caption" color={colors.muted}>
          {t("community.composer.errors.tooShort", { min: COMMUNITY_LIMITS.postMin })}
        </Text>
      ) : null}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  reminder: { flexDirection: "row", gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.peach },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  actions: { flexDirection: "row", gap: spacing.sm },
  error: { padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.dangerSoft },
  flex: { flex: 1 },
});
