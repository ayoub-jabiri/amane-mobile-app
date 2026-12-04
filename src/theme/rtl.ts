import { I18nManager, type TextStyle } from "react-native";

/*
 * Layout uses logical props (marginStart, paddingEnd, `start`/`end`, row direction), which React Native
 * flips natively once `I18nManager.forceRTL` has applied. These helpers cover the rest (text alignment,
 * transforms, icon mirroring) and keep the UI right even before the RTL restart has happened.
 */

/** Whether the native layout already runs in the language's direction. */
export const nativeMatches = (isRTL: boolean) => I18nManager.isRTL === isRTL;

/** Physical alignment that lands on the reading start, whatever the native direction. */
export function startAlign(isRTL: boolean): TextStyle["textAlign"] {
  // Native RTL flips "left"/"right" itself, so ask for the opposite physical side when they disagree.
  if (I18nManager.isRTL) return isRTL ? "left" : "right";
  return isRTL ? "right" : "left";
}

export function endAlign(isRTL: boolean): TextStyle["textAlign"] {
  return startAlign(isRTL) === "left" ? "right" : "left";
}

/** +1 when "forward" (the reading direction) is to the right on screen, -1 when it is to the left. */
export const forwardSign = (isRTL: boolean) => (isRTL ? -1 : 1);

/** Row direction for the reading order, when native layout has not flipped (yet). */
export const rowDirection = (isRTL: boolean) => (nativeMatches(isRTL) ? "row" : "row-reverse") as "row" | "row-reverse";
