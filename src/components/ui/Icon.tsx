import { SymbolView } from "expo-symbols";
import type { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors } from "@/theme";

type SymbolName = ComponentProps<typeof SymbolView>["name"];

/** App icon names -> SF Symbols (iOS) and Material Symbols (Android, web). */
const icons = {
  home: { ios: "house.fill", android: "home", web: "home" },
  map: { ios: "map.fill", android: "map", web: "map" },
  chat: { ios: "bubble.left.and.bubble.right.fill", android: "forum", web: "forum" },
  support: { ios: "heart.fill", android: "volunteer_activism", web: "volunteer_activism" },
  more: { ios: "ellipsis", android: "more_horiz", web: "more_horiz" },
  language: { ios: "globe", android: "language", web: "language" },
  forward: { ios: "chevron.right", android: "chevron_right", web: "chevron_right" },
  back: { ios: "chevron.left", android: "chevron_left", web: "chevron_left" },
  arrowForward: { ios: "arrow.right", android: "arrow_forward", web: "arrow_forward" },
  close: { ios: "xmark", android: "close", web: "close" },
  search: { ios: "magnifyingglass", android: "search", web: "search" },
  call: { ios: "phone.fill", android: "call", web: "call" },
  locate: { ios: "location.fill", android: "my_location", web: "my_location" },
  mic: { ios: "mic.fill", android: "mic", web: "mic" },
  send: { ios: "paperplane.fill", android: "send", web: "send" },
  lock: { ios: "lock.fill", android: "lock", web: "lock" },
  shield: { ios: "shield.fill", android: "shield", web: "shield" },
  warning: { ios: "exclamationmark.triangle.fill", android: "warning", web: "warning" },
  check: { ios: "checkmark", android: "check", web: "check" },
  checkCircle: { ios: "checkmark.circle.fill", android: "check_circle", web: "check_circle" },
  info: { ios: "info.circle", android: "info", web: "info" },
  legal: { ios: "building.columns.fill", android: "account_balance", web: "account_balance" },
  book: { ios: "book.fill", android: "menu_book", web: "menu_book" },
  route: { ios: "signpost.right.fill", android: "route", web: "route" },
  exit: { ios: "rectangle.portrait.and.arrow.right", android: "exit_to_app", web: "exit_to_app" },
  pin: { ios: "mappin.and.ellipse", android: "location_on", web: "location_on" },
  clock: { ios: "clock.fill", android: "schedule", web: "schedule" },
  category: { ios: "square.grid.2x2.fill", android: "category", web: "category" },
  edit: { ios: "pencil", android: "edit", web: "edit" },
  trash: { ios: "trash", android: "delete", web: "delete" },
  refresh: { ios: "arrow.clockwise", android: "refresh", web: "refresh" },
  list: { ios: "list.bullet", android: "list", web: "list" },
  external: { ios: "arrow.up.right.square", android: "open_in_new", web: "open_in_new" },
  mail: { ios: "envelope.fill", android: "mail", web: "mail" },
  flag: { ios: "flag.fill", android: "flag", web: "flag" },
  health: { ios: "cross.case.fill", android: "local_hospital", web: "local_hospital" },
  police: { ios: "shield.lefthalf.filled", android: "local_police", web: "local_police" },
  gavel: { ios: "hammer.fill", android: "gavel", web: "gavel" },
  groups: { ios: "person.3.fill", android: "groups", web: "groups" },
  listening: { ios: "ear.fill", android: "hearing", web: "hearing" },
  plus: { ios: "plus", android: "add", web: "add" },
  stop: { ios: "stop.fill", android: "stop", web: "stop" },
  hidden: { ios: "eye.slash.fill", android: "visibility_off", web: "visibility_off" },
  help: { ios: "questionmark.circle", android: "help", web: "help" },
  note: { ios: "note.text", android: "sticky_note_2", web: "sticky_note_2" },
  balance: { ios: "scalemass.fill", android: "balance", web: "balance" },
  world: { ios: "globe.europe.africa.fill", android: "public", web: "public" },
  filters: { ios: "slider.horizontal.3", android: "tune", web: "tune" },
  expand: { ios: "chevron.down", android: "expand_more", web: "expand_more" },
  heart: { ios: "heart.fill", android: "favorite", web: "favorite" },
  bolt: { ios: "bolt.fill", android: "bolt", web: "bolt" },
  hand: { ios: "hand.raised.fill", android: "back_hand", web: "back_hand" },
  comment: { ios: "bubble.left.fill", android: "chat_bubble", web: "chat_bubble" },
  reply: { ios: "arrowshape.turn.up.left.fill", android: "reply", web: "reply" },
} as const satisfies Record<string, SymbolName>;

export type IconName = keyof typeof icons;

/** Icons that point along the reading direction and must mirror in RTL. */
const directional: ReadonlySet<IconName> = new Set(["forward", "back", "arrowForward", "exit", "send", "reply"]);

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

/** Decorative by default: give the surrounding control the accessible label. */
export function Icon({ name, size = 22, color = colors.navy }: IconProps) {
  const { isRTL } = usePreferences();
  const mirrored = isRTL && directional.has(name);
  return (
    <View
      style={[{ width: size, height: size }, mirrored && styles.mirrored]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <SymbolView name={icons[name]} size={size} tintColor={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  mirrored: { transform: [{ scaleX: -1 }] },
});
