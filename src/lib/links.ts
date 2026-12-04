import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { isAllowedUrl, telHref } from "@/lib/utils";

/**
 * The only way the app leaves itself: `https:` pages open in an in-app browser (no shared history
 * with the system browser on iOS), `tel:` goes to the dialer. Anything else is refused.
 */
export async function openExternal(url: string): Promise<boolean> {
  if (!isAllowedUrl(url)) return false;
  try {
    if (url.startsWith("tel:")) {
      await Linking.openURL(url);
    } else {
      await WebBrowser.openBrowserAsync(url, {
        presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
        dismissButtonStyle: "close",
      });
    }
    return true;
  } catch {
    return false;
  }
}

export const callNumber = (phone: string) => openExternal(telHref(phone));
