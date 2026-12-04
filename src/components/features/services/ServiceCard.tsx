import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Badge, Button, Card, Icon, Text } from "@/components/ui";
import { callNumber, openExternal } from "@/lib/links";
import { colors, spacing } from "@/theme";
import type { SupportService } from "@/types";

/** One directory listing. Calls go through the dialer; email is shown as text only (never a mailto link). */
export function ServiceCard({ service, cityName }: { service: SupportService; cityName?: string }) {
  const { t } = useTranslation();
  const location = service.locationLabel ?? (service.scope === "national" ? t("services.national") : cityName ?? "");
  const extraPhones = (service.phones ?? []).filter(
    (phone) => service.action.kind !== "call" || phone !== service.action.phone,
  );

  return (
    <Card style={styles.card}>
      <View style={styles.tags}>
        <Badge label={service.serviceLabel} tone={service.scope === "national" ? "orange" : "navy"} />
        <Badge
          label={t(`services.sourceTypes.${service.sourceType}`)}
          tone="mint"
          icon={service.verified ? "checkCircle" : "info"}
        />
      </View>
      <Text variant="heading">{service.name}</Text>
      {location ? (
        <View style={styles.line}>
          <Icon name="pin" size={16} color={colors.muted} />
          <Text variant="small" color={colors.muted} style={styles.flex}>
            {location}
          </Text>
        </View>
      ) : null}
      {service.description ? <Text variant="small">{service.description}</Text> : null}
      {service.address ? (
        <Text variant="small" color={colors.muted} selectable>
          {service.address}
        </Text>
      ) : null}
      {service.email ? (
        <View style={styles.line}>
          <Icon name="mail" size={16} color={colors.muted} />
          <Text variant="small" color={colors.muted} selectable style={styles.flex}>
            {service.email}
          </Text>
        </View>
      ) : null}

      {service.action.kind === "call" ? (
        <Button
          label={`${t("services.call")} ${service.action.phone}`}
          icon="call"
          variant="navy"
          block
          haptic="light"
          accessibilityHint={t("app.services.callA11y", { name: service.name, phone: service.action.phone })}
          onPress={() => service.action.kind === "call" && void callNumber(service.action.phone)}
        />
      ) : (
        <Button
          label={service.action.label || t("app.services.openLink")}
          icon="external"
          variant="secondary"
          block
          accessibilityHint={t("app.common.opensBrowser")}
          onPress={() => service.action.kind === "link" && void openExternal(service.action.url)}
        />
      )}
      {extraPhones.map((phone) => (
        <Button
          key={phone}
          label={phone}
          icon="call"
          variant="ghost"
          size="sm"
          accessibilityHint={t("app.services.callA11y", { name: service.name, phone })}
          onPress={() => void callNumber(phone)}
        />
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  line: { flexDirection: "row", gap: spacing.xs, alignItems: "center" },
  flex: { flex: 1 },
});
