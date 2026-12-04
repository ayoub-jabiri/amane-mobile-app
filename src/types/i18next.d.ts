import "i18next";
import type { appAr } from "@/messages/app/ar";
import type { ar } from "@/messages/ar";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof ar & { app: typeof appAr } };
    interpolationPrefix: "{";
    interpolationSuffix: "}";
    returnNull: false;
  }
}
