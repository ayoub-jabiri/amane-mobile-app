import type { NavItem } from "@/types";
import type { Translatable } from "@/lib/i18n";

export const mainNav: Translatable<NavItem>[] = [
  {
    href: "/",
    label: {
      ar: "الرئيسية",
      ary: "الرئيسية",
      zgh: "ⵜⴰⵙⵏⴰ ⵜⴰⴷⵙⵍⴰⵏⵜ",
      en: "Home",
      fr: "Accueil",
    },
  },
  {
    href: "/map",
    label: {
      ar: "خريطة التحرش",
      ary: "خريطة التحرش",
      zgh: "ⵜⴰⴽⴰⵔⴹⴰ ⵏ ⵓⵙⵙⵓⵇⵙ",
      en: "Harassment map",
      fr: "Carte du harcèlement",
    },
  },
  {
    href: "/violence",
    label: {
      ar: "أشكال العنف",
      ary: "أنواع العنف",
      zgh: "ⵜⵉⵍⵖⵉⵡⵉⵏ ⵏ ⵓⵙⵓⵔⵙ",
      en: "Forms of violence",
      fr: "Formes de violence",
    },
  },
  {
    href: "/rights",
    label: {
      ar: "حقوقي",
      ary: "حقوقي",
      zgh: "ⵉⵣⵔⴼⴰⵏ ⵉⵏⵓ",
      en: "My rights",
      fr: "Mes droits",
    },
  },
  {
    href: "/pathway",
    label: {
      ar: "مسار الدعم",
      ary: "طريق الدعم",
      zgh: "ⴰⴱⵔⵉⴷ ⵏ ⵜⵡⵉⵙⵉ",
      en: "Support pathway",
      fr: "Parcours de soutien",
    },
  },
  {
    href: "/services",
    label: {
      ar: "الخدمات",
      ary: "الخدمات",
      zgh: "ⵜⵉⵏⴰⴼⵓⵜⵉⵏ",
      en: "Services",
      fr: "Services",
    },
  },
  {
    href: "/chat",
    label: {
      ar: "اسألي أمان",
      ary: "سولي أمان",
      zgh: "ⵙⵇⵙⴰ ⴰⵎⴰⵏ",
      en: "Ask Amane",
      fr: "Demandez à Amane",
    },
  },
];

export interface EntryTile {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
}

export const homeEntryTiles: Translatable<EntryTile>[] = [
  {
    id: "understand",
    eyebrow: {
      ar: "01 / افهمي",
      ary: "01 / فهمي",
      zgh: "01 / ⴼⵀⵎ",
      en: "01 / Understand",
      fr: "01 / Comprendre",
    },
    title: {
      ar: "فهم العنف",
      ary: "نفهمو العنف",
      zgh: "ⴰⴼⵀⴰⵎ ⵏ ⵓⵙⵓⵔⵙ",
      en: "Understanding violence",
      fr: "Comprendre la violence",
    },
    description: {
      ar: "تعرّفي على أشكال العنف والعلامات التي تستحق الانتباه.",
      ary: "تعرّفي على أنواع العنف والعلامات اللي خاصك تردّي ليهم البال.",
      zgh: "ⵙⵙⵏ ⵜⵉⵍⵖⵉⵡⵉⵏ ⵏ ⵓⵙⵓⵔⵙ ⴷ ⵜⵎⴰⵜⴰⵔⵉⵏ ⵍⵍⵉ ⵉⵍⴰⵇⵏ ⴰⴷ ⵜⵏⵜ ⵜⵃⴹⵓⴷ.",
      en: "Learn about the forms of violence and the signs worth paying attention to.",
      fr: "Découvrez les formes de violence et les signes qui méritent votre attention.",
    },
    href: "/violence",
  },
  {
    id: "know",
    eyebrow: {
      ar: "02 / اعرفي",
      ary: "02 / عرفي",
      zgh: "02 / ⵙⵙⵏ",
      en: "02 / Know",
      fr: "02 / Savoir",
    },
    title: {
      ar: "حقوقي في المغرب",
      ary: "حقوقي فالمغرب",
      zgh: "ⵉⵣⵔⴼⴰⵏ ⵉⵏⵓ ⴳ ⵍⵎⵖⵔⵉⴱ",
      en: "My rights in Morocco",
      fr: "Mes droits au Maroc",
    },
    description: {
      ar: "معلومة قانونية مبسطة، مع مصدر رسمي للرجوع إليه.",
      ary: "معلومة قانونية ساهلة، ومعاها مصدر رسمي ترجعي ليه.",
      zgh: "ⵉⵙⴰⵍⵍⵏ ⵉⵣⵔⴼⴰⵏⵏ ⵉⵙⵀⵍⵏ, ⴷ ⵢⴰⵏ ⵓⵙⴰⴳⵎ ⴰⵏⴰⵎⵓⵙ ⵖⵔ ⵜⵣⵎⵔⴷ ⴰⴷ ⵜⴰⵖⵓⵍⴷ.",
      en: "Simple legal information, with an official source you can refer to.",
      fr: "Une information juridique simplifiée, avec une source officielle à consulter.",
    },
    href: "/rights",
  },
  {
    id: "choose",
    eyebrow: {
      ar: "03 / اختاري",
      ary: "03 / ختاري",
      zgh: "03 / ⵙⵜⵉ",
      en: "03 / Choose",
      fr: "03 / Choisir",
    },
    title: {
      ar: "مسار الدعم",
      ary: "طريق الدعم",
      zgh: "ⴰⴱⵔⵉⴷ ⵏ ⵜⵡⵉⵙⵉ",
      en: "Support pathway",
      fr: "Parcours de soutien",
    },
    description: {
      ar: "خيارات الاستماع والمواكبة، وما يمكن أن تحتاجيه.",
      ary: "الاختيارات ديال الاستماع والمواكبة، وشنو يقدر تحتاجي.",
      zgh: "ⵜⵉⵖⴰⵔⴰⵙⵉⵏ ⵏ ⵓⵙⴼⵍⴷ ⴷ ⵜⵡⵉⵙⵉ, ⴷ ⵎⴰⴷ ⴰⵎ ⵉⵣⵎⵔⵏ ⴰⴷ ⵉⵍⴰⵇ.",
      en: "Options for listening and support, and what you might need.",
      fr: "Les options d'écoute et d'accompagnement, et ce dont vous pourriez avoir besoin.",
    },
    href: "/pathway",
  },
  {
    id: "connect",
    eyebrow: {
      ar: "04 / تواصلي",
      ary: "04 / تاصلي",
      zgh: "04 / ⵎⵢⴰⵡⴰⴹ",
      en: "04 / Connect",
      fr: "04 / Contacter",
    },
    title: {
      ar: "إيجاد خدمة قريبة",
      ary: "لقاي خدمة قريبة ليك",
      zgh: "ⴰⴼ ⵢⴰⵜ ⵜⵏⴰⴼⵓⵜ ⵉⵇⵔⴱⵏ ⵖⵓⵔⵎ",
      en: "Find a service near you",
      fr: "Trouver un service proche",
    },
    description: {
      ar: "ابحثي حسب الجهة والمدينة ونوع الدعم المناسب لكِ.",
      ary: "قلّبي على حساب الجهة والمدينة ونوع الدعم اللي مناسب ليك.",
      zgh: "ⵔⵣⵓ ⵙ ⵜⵙⴳⴰ, ⵜⴰⵎⴷⵉⵏⵜ ⴷ ⵡⴰⵏⴰⵡ ⵏ ⵜⵡⵉⵙⵉ ⵍⵍⵉ ⴰⵎ ⵉⵍⴰⵇⵏ.",
      en: "Search by region, city and the type of support that suits you.",
      fr: "Recherchez par région, ville et type de soutien adapté à vos besoins.",
    },
    href: "/services",
  },
];
