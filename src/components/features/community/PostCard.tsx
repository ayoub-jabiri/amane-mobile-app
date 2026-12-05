import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { Badge, Card, Icon, Text, type BadgeTone } from "@/components/ui";
import type { CommunityCategory, CommunityPost } from "@/lib/schemas/community";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, spacing } from "@/theme";
import { FlagButton } from "./FlagButton";
import { ReactionBar } from "./ReactionBar";
import { relativeTime } from "./format";

const categoryTone: Record<CommunityCategory, BadgeTone> = {
  experience: "orange",
  advice: "navy",
  healing: "mint",
  question: "neutral",
  encouragement: "orange",
};

/** In the feed long stories are clamped to this many lines; the thread shows everything. */
export const FEED_BODY_LINES = 6;

/** One shared story: category, anonymous alias, time, text, supportive reactions, messages link and "Report". */
export function PostCard({ post, full = false }: { post: CommunityPost; full?: boolean }) {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const alias = post.author_alias || t("community.post.anonymous");
  const title = post.title || (full ? t("community.post.untitled") : null);
  const openThread = () => router.push({ pathname: "/community/[id]", params: { id: String(post.id) } });

  return (
    <Card tone="white" style={styles.card}>
      <View style={styles.meta}>
        <Badge label={t(`community.categories.${post.category}`)} tone={categoryTone[post.category]} />
        <Text variant="smallStrong">{alias}</Text>
        <Text variant="small" color={colors.muted}>
          · {relativeTime(post.created_at, locale)}
        </Text>
      </View>

      {title ? (
        <Text variant="heading" accessibilityRole="header">
          {title}
        </Text>
      ) : null}

      <Text numberOfLines={full ? undefined : FEED_BODY_LINES} selectable={full}>
        {post.body}
      </Text>

      <View style={styles.footer}>
        <ReactionBar postId={post.id} state={post} />
        <View style={styles.links}>
          {full ? null : (
            <PressableScale
              onPress={openThread}
              accessibilityRole="link"
              accessibilityLabel={`${t("community.post.comments", { count: post.comments_count })}, ${t("community.post.readThread")}`}
              style={styles.link}
            >
              <Icon name="comment" size={16} color={colors.navy} />
              <Text variant="smallStrong">{t("community.post.comments", { count: post.comments_count })}</Text>
            </PressableScale>
          )}
          <View style={styles.flex} />
          <FlagButton type="post" id={post.id} />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  meta: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: spacing.sm },
  footer: {
    gap: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  links: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  link: { flexDirection: "row", alignItems: "center", gap: spacing.xs, minHeight: 44 },
  flex: { flex: 1 },
});
