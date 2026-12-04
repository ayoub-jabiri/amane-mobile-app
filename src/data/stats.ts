import type { Translatable } from "@/lib/i18n";
import type { Stat } from "@/types";

/** Describes the guide's content, not the prevalence of violence. */
export const stats: Translatable<Stat>[] = [
  {
    id: "violence-forms",
    label: {
      ar: "أشكال للعنف",
      ary: "أنواع ديال العنف",
      zgh: "ⵜⵉⵍⵖⵉⵡⵉⵏ ⵏ ⵓⵙⵓⵔⵙ",
      en: "forms of violence",
      fr: "formes de violence",
    },
    value: 4,
  },
  {
    id: "legal-topics",
    label: {
      ar: "مواضيع قانونية",
      ary: "مواضيع ديال القانون",
      zgh: "ⵉⵙⵏⵜⵍ ⵉⵣⵔⴼⴰⵏⵏ",
      en: "legal topics",
      fr: "thèmes juridiques",
    },
    value: 6,
  },
  {
    id: "service-models",
    label: {
      ar: "نماذج لخدمات الدعم",
      ary: "أنواع ديال خدمات الدعم",
      zgh: "ⵉⵏⴰⵡⵏ ⵏ ⵜⵏⴰⴼⵓⵜⵉⵏ ⵏ ⵜⵡⵉⵙⵉ",
      en: "types of support services",
      fr: "types de services d’aide",
    },
    value: 4,
  },
  {
    id: "regions",
    label: {
      ar: "جهة مغربية",
      ary: "جهات ديال المغرب",
      zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵍⵎⵖⵔⵉⴱ",
      en: "Moroccan regions",
      fr: "régions du Maroc",
    },
    value: 12,
  },
];
