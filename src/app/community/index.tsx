import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { CommunityIntro } from "@/components/features/community/CommunityIntro";
import { Composer } from "@/components/features/community/Composer";
import { PostCard } from "@/components/features/community/PostCard";
import {
  Button,
  Chip,
  EmptyState,
  ErrorState,
  Header,
  Headline,
  IconButton,
  Screen,
  SearchField,
  SkeletonList,
  Text,
  Toast,
} from "@/components/ui";
import { mergePosts } from "@/lib/api/community";
import { toApiError } from "@/lib/api/errors";
import { useCommunityFeed } from "@/lib/api/hooks";
import { COMMUNITY_SEARCH_DEBOUNCE_MS } from "@/lib/constants";
import { communityCategories, communitySorts, type CommunityCategory, type CommunitySort } from "@/lib/schemas/community";
import { colors, spacing } from "@/theme";

/** The anonymous community space: filters, sorting, search, infinite list, and the composer (also opened by `?share=1`). */
export default function CommunityScreen() {
  const { t } = useTranslation();
  const { share } = useLocalSearchParams<{ share?: string }>();
  const [category, setCategory] = useState<CommunityCategory | "all">("all");
  const [sort, setSort] = useState<CommunitySort>("recent");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [composerOpen, setComposerOpen] = useState(share === "1");
  const [toast, setToast] = useState<string | null>(null);
  const feed = useCommunityFeed({ category, sort, q });
  const posts = feed.data ? mergePosts(feed.data.pages) : [];

  useEffect(() => {
    const timer = setTimeout(() => setQ(search.trim()), COMMUNITY_SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const loadMore = () => {
    if (feed.hasNextPage && !feed.isFetchingNextPage && !feed.isFetchNextPageError) void feed.fetchNextPage();
  };

  const header = (
    <View style={styles.head}>
      <Text variant="eyebrow" color={colors.accent}>
        {t("community.eyebrow")}
      </Text>
      <Headline lines={t("community.titleLines", { returnObjects: true })} highlight={t("community.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("community.lead")}</Text>
      <CommunityIntro />
      <Button label={t("community.share")} icon="edit" block onPress={() => setComposerOpen(true)} />

      <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel={t("community.categoriesLabel")}>
        {(["all", ...communityCategories] as const).map((value) => (
          <Chip
            key={value}
            label={t(`community.categories.${value}`)}
            role="radio"
            selected={category === value}
            onPress={() => setCategory(value)}
          />
        ))}
      </View>
      <SearchField
        value={search}
        onChangeText={setSearch}
        label={t("community.search.label")}
        placeholder={t("community.search.placeholder")}
        clearLabel={t("app.violence.searchClear")}
      />
      <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel={t("community.sort.label")}>
        {communitySorts.map((value) => (
          <Chip
            key={value}
            label={t(`community.sort.${value}`)}
            icon={value === "recent" ? "clock" : "heart"}
            role="radio"
            selected={sort === value}
            onPress={() => setSort(value)}
          />
        ))}
      </View>
    </View>
  );

  const empty = feed.isPending ? (
    <SkeletonList label={t("community.states.loading")} count={3} itemHeight={180} />
  ) : feed.isError ? (
    <ErrorState
      body={toApiError(feed.error).kind === "rateLimited" ? t("community.states.rateLimited") : t("community.states.error")}
      onRetry={() => feed.refetch()}
    />
  ) : (
    <EmptyState icon="groups" title={t("community.states.empty")} actionLabel={t("community.share")} onAction={() => setComposerOpen(true)} />
  );

  const footer = feed.isFetchingNextPage ? (
    <SkeletonList label={t("community.states.loading")} count={1} itemHeight={180} />
  ) : feed.isFetchNextPageError ? (
    <View style={styles.more}>
      <Text variant="small" color={colors.danger} align="center" accessibilityLiveRegion="polite">
        {t("community.states.error")}
      </Text>
      <Button label={t("community.states.loadMore")} variant="secondary" size="sm" icon="refresh" onPress={() => void feed.fetchNextPage()} />
    </View>
  ) : undefined;

  return (
    <Screen
      scroll={false}
      header={
        <Header
          back
          title={t("community.metaTitle")}
          end={<IconButton icon="edit" label={t("community.share")} variant="navy" onPress={() => setComposerOpen(true)} />}
        />
      }
    >
      <FlatList
        data={posts}
        keyExtractor={(post) => String(post.id)}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        ListFooterComponent={footer}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={feed.isRefetching && !feed.isFetchingNextPage} onRefresh={() => void feed.refetch()} tintColor={colors.navy} />
        }
      />
      <Composer
        visible={composerOpen}
        onClose={() => setComposerOpen(false)}
        onPosted={(_post, visible) => {
          setComposerOpen(false);
          setToast(visible ? t("community.composer.published") : t("community.composer.pending"));
          if (visible) {
            setCategory("all");
            setSort("recent");
            setSearch("");
            setQ("");
          }
        }}
      />
      <Toast message={toast} onHide={() => setToast(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.lg },
  head: { gap: spacing.md },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  more: { gap: spacing.sm, alignItems: "center" },
});
