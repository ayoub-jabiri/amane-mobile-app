import type { Localized, Translatable } from "@/lib/i18n";
import type { LegalSource, MapCity, Region, ServiceType } from "@/types";

/*
 * Vocabulary of the support directory. The listings themselves (names, phones, emails, addresses) are
 * never written here: they come from the official Béni Mellal-Khénifra directory (Projet Aïcha), served by
 * the backend's `GET /public/centers` and mirrored in `src/data/support-directory.json` (see
 * `npm run directory:sync`). Only labels, descriptions and the region/province lists live in this file.
 */

/** Every listing cites the same official source. */
export const directorySource: Translatable<LegalSource> = {
  label: {
    ar: "مشروع عائشة — خريطة خدمات التكفل، جهة بني ملال-خنيفرة",
    ary: "مشروع عائشة — خريطة ديال خدمات التكفل فجهة بني ملال-خنيفرة",
    zgh: "Projet Aïcha — cartographie des services de prise en charge, région Béni Mellal-Khénifra",
    en: "Projet Aïcha — mapping of support services, Béni Mellal-Khénifra region",
    fr: "Projet Aïcha — cartographie des services de prise en charge, région Béni Mellal-Khénifra",
  },
  reference: "Projet Aïcha",
};

export const regions: Translatable<Region>[] = [
  {
    id: "beni-mellal-khenifra",
    name: {
      ar: "بني ملال - خنيفرة",
      ary: "بني ملال - خنيفرة",
      zgh: "ⴰⵢⵜ ⵎⵍⵍⴰⵍ - ⵅⵏⵉⴼⵔⴰ",
      en: "Béni Mellal-Khénifra",
      fr: "Béni Mellal-Khénifra",
    },
  },
];

/**
 * The five provinces of the region, used as the "city" filter. Their outlines on the services map come
 * from src/data/province-map.json (`npm run map:provinces`), keyed by the same ids.
 */
export const mapCities: Translatable<MapCity>[] = [
  {
    id: "beni-mellal",
    name: { ar: "بني ملال", ary: "بني ملال", zgh: "ⴰⵢⵜ ⵎⵍⵍⴰⵍ", en: "Beni Mellal", fr: "Béni Mellal" },
  },
  {
    id: "fkih-ben-salah",
    name: { ar: "الفقيه بن صالح", ary: "الفقيه بن صالح", zgh: "ⵍⴼⵇⵉⵀ ⴱⵏ ⵚⴰⵍⵃ", en: "Fkih Ben Salah", fr: "Fkih Ben Salah" },
  },
  {
    id: "khouribga",
    name: { ar: "خريبكة", ary: "خريبكة", zgh: "ⵅⵔⵉⴱⴽⴰ", en: "Khouribga", fr: "Khouribga" },
  },
  {
    id: "khenifra",
    name: { ar: "خنيفرة", ary: "خنيفرة", zgh: "ⵅⵏⵉⴼⵔⴰ", en: "Khenifra", fr: "Khénifra" },
  },
  {
    id: "azilal",
    name: { ar: "أزيلال", ary: "أزيلال", zgh: "ⴰⵣⵉⵍⴰⵍ", en: "Azilal", fr: "Azilal" },
  },
];

/** Province name as written in the directory -> id of `mapCities`. */
export const provinceIds: Record<string, string> = {
  "Béni Mellal": "beni-mellal",
  "Fkih Ben Salah": "fkih-ben-salah",
  Khouribga: "khouribga",
  Khénifra: "khenifra",
  Azilal: "azilal",
};

export const directoryRegionId = "beni-mellal-khenifra";

/** What the directory calls a category, and how the web app presents it. */
export interface DirectoryCategoryInfo {
  type: ServiceType;
  label: Localized;
  description: Localized;
}

export const directoryCategories: Record<string, DirectoryCategoryInfo> = {
  court: {
    type: "prosecutor",
    label: {
      ar: "النيابة العامة (خلية التكفل)",
      ary: "النيابة العامة (خلية ديال التكفل)",
      zgh: "ⵜⴰⵏⴰⵢⴱⵜ ⵜⴰⵎⴰⵜⴰⵢⵜ — ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ",
      en: "Prosecutor's office (support cell)",
      fr: "Parquet (cellule de prise en charge)",
    },
    description: {
      ar: "خلية للتكفل بالنساء ضحايا العنف لدى النيابة العامة، وإمكانية تقديم شكاية أمام النيابة العامة.",
      ary: "خلية ديال التكفل بالنساء ضحايا العنف عند النيابة العامة، وتقدري تدير الشكاية عند النيابة العامة.",
      zgh: "ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ ⵏ ⵜⵎⵖⴰⵔⵉⵏ ⴳ ⵜⴰⵏⴰⵢⴱⵜ ⵜⴰⵎⴰⵜⴰⵢⵜ: ⴰⵡⵉ ⵜⴰⵛⴽⴰⵢⵜ.",
      en: "Support cell for women victims of violence at the prosecutor's office, where a complaint can be filed with the public prosecutor.",
      fr: "Cellule de prise en charge des femmes victimes de violence au Parquet : dépôt de plainte auprès du ministère public.",
    },
  },
  hospital: {
    type: "hospital",
    label: {
      ar: "مستشفى (خلية التكفل)",
      ary: "سبيطار (خلية التكفل)",
      zgh: "ⴰⵙⴳⵏⴼⵓ — ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ",
      en: "Hospital (support cell)",
      fr: "Hôpital (cellule de prise en charge)",
    },
    description: {
      ar: "خلية للتكفل داخل المستشفى: فحوصات وشواهد طبية قانونية مجانية للنساء ضحايا العنف.",
      ary: "خلية ديال التكفل فالسبيطار: فحوصات وشهادات طبية قانونية بلا فلوس للنساء ضحايا العنف.",
      zgh: "ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ ⴳ ⵓⵙⴳⵏⴼⵓ: examens et certificats médico-légaux gratuits.",
      en: "Support cell inside the hospital: free medical examinations and medico-legal certificates for women victims of violence.",
      fr: "Cellule de prise en charge à l'hôpital : examens et certificats médico-légaux gratuits pour les femmes victimes de violence.",
    },
  },
  police: {
    type: "police",
    label: {
      ar: "الأمن الوطني — الشرطة القضائية",
      ary: "الأمن الوطني — البوليس القضائي",
      zgh: "ⴱⵓⵍⵉⵙ",
      en: "National Security — judicial police",
      fr: "Sûreté nationale — police judiciaire",
    },
    description: {
      ar: "الشرطة القضائية بالمجال الحضري: تقديم الشكاية والبحث. رقم النجدة الوطني: 19.",
      ary: "البوليس القضائي فالمدينة: كتقدري تدير الشكاية وكيديرو البحث. نمرة النجدة الوطنية: 19.",
      zgh: "ⴱⵓⵍⵉⵙ ⵏ ⵜⵎⴷⵉⵏⵜ: ⴰⵡⵉ ⵜⴰⵛⴽⴰⵢⵜ (police judiciaire, zone urbaine). 19.",
      en: "Judicial police in urban areas: filing a complaint and investigation. National emergency number: 19.",
      fr: "Police judiciaire en zone urbaine : dépôt de plainte et enquête. Numéro d'urgence national : 19.",
    },
  },
  gendarmerie: {
    type: "gendarmerie",
    label: {
      ar: "الدرك الملكي (المجال القروي)",
      ary: "الدرك الملكي (البادية)",
      zgh: "ⵜⴰⵊⴰⵏⴷⴰⵔⵎⵉⵜ ⵜⴰⴳⵍⴷⴰⵏⵜ",
      en: "Royal Gendarmerie (rural areas)",
      fr: "Gendarmerie Royale (zone rurale)",
    },
    description: {
      ar: "الدرك الملكي بالمجال القروي والمراكز الترابية: تقديم الشكاية والبحث. رقم النجدة الوطني: 177.",
      ary: "الدرك الملكي فالبادية والمراكز الترابية: كتقدري تدير الشكاية وكيديرو البحث. نمرة النجدة الوطنية: 177.",
      zgh: "ⵜⴰⵊⴰⵏⴷⴰⵔⵎⵉⵜ ⵜⴰⴳⵍⴷⴰⵏⵜ: ⴰⵡⵉ ⵜⴰⵛⴽⴰⵢⵜ (zone rurale, centres territoriaux). 177.",
      en: "Gendarmerie in rural areas and territorial centres: filing a complaint and investigation. National emergency number: 177.",
      fr: "Dépôt de plainte et enquête en zone rurale et centres territoriaux. Numéro d'urgence national : 177.",
    },
  },
  entraide_nationale: {
    type: "entraide_nationale",
    label: {
      ar: "التعاون الوطني",
      ary: "التعاون الوطني",
      zgh: "Entraide Nationale",
      en: "Entraide Nationale",
      fr: "Entraide Nationale",
    },
    description: {
      ar: "مركز أو فضاء متعدد الوظائف: استقبال وإيواء استعجالي وتكوين.",
      ary: "مركز ولا فضاء متعدد الوظائف: استقبال، مبيت استعجالي وتكوين.",
      zgh: "Entraide Nationale: ⴰⵙⵏⵓⴱⴳ, hébergement d'urgence, formation.",
      en: "Multifunctional centre or space: reception, emergency accommodation and training.",
      fr: "Centre ou espace multifonctionnel : accueil, hébergement d'urgence et formation.",
    },
  },
  youth_listening_center: {
    type: "listening_center",
    label: {
      ar: "استماع وتوجيه (قطاع الشباب)",
      ary: "الاستماع والتوجيه (قطاع الشباب)",
      zgh: "ⴰⵙⴼⵍⴷ ⴷ ⵓⵙⵏⵎⴰⵍ",
      en: "Listening & guidance (Youth sector)",
      fr: "Écoute et orientation (secteur Jeunesse)",
    },
    description: {
      ar: "خلية للإنصات تابعة لمديرية قطاع الشباب: الإنصات والوساطة الأسرية.",
      ary: "خلية ديال الاستماع تابعة لمديرية قطاع الشباب: الاستماع والوساطة العائلية.",
      zgh: "ⴰⵙⴼⵍⴷ ⴷ ⵓⵙⵏⵎⴰⵍ (secteur Jeunesse), médiation familiale.",
      en: "Listening cell of the Youth sector directorate: listening and family mediation.",
      fr: "Cellule d'écoute de la Direction du secteur Jeunesse : écoute et médiation familiale.",
    },
  },
  human_rights: {
    type: "human_rights",
    label: {
      ar: "المجلس الجهوي لحقوق الإنسان",
      ary: "المجلس الجهوي ديال حقوق الإنسان",
      zgh: "Conseil régional des droits de l'homme (CRDH)",
      en: "Regional Human Rights Council (CRDH)",
      fr: "Conseil régional des droits de l'homme (CRDH)",
    },
    description: {
      ar: "المجلس الجهوي لحقوق الإنسان: التظلم والتوجيه في مجال حقوق الإنسان.",
      ary: "المجلس الجهوي لحقوق الإنسان: التظلم والتوجيه فمجال حقوق الإنسان.",
      zgh: "CRDH: ⴰⵙⵏⵎⴰⵍ ⴷ ⵓⵙⵏⵓⴱⴳ (recours en matière de droits humains).",
      en: "Regional Human Rights Council: recourse and guidance on human rights matters.",
      fr: "Recours et orientation en matière de droits humains.",
    },
  },
  association: {
    type: "ngo",
    label: {
      ar: "جمعية",
      ary: "جمعية",
      zgh: "ⵜⴰⵎⵓⵙⵙⵓⵏⵜ",
      en: "Association",
      fr: "Association",
    },
    description: {
      ar: "جمعية من المجتمع المدني: الإنصات والمواكبة والتوجيه القانوني.",
      ary: "جمعية ديال المجتمع المدني: الاستماع والمواكبة والتوجيه القانوني.",
      zgh: "ⵜⴰⵎⵓⵙⵙⵓⵏⵜ: ⴰⵙⴼⵍⴷ, ⴰⵎⵓⵏ ⴷ ⵓⵙⵏⵎⴰⵍ ⴰⵣⵔⴼⴰⵏ.",
      en: "Civil society association: listening, accompaniment and legal guidance.",
      fr: "Association de la société civile : écoute, accompagnement et orientation juridique.",
    },
  },
  online_portal: {
    type: "online_portal",
    label: {
      ar: "بوابة إلكترونية",
      ary: "بوابة إلكترونية",
      zgh: "ⵜⴰⵡⵡⵓⵔⵜ ⵏ Internet",
      en: "Online portal",
      fr: "Portail en ligne",
    },
    description: {
      ar: "البوابة الوطنية للشكايات: تقديم شكاية أو تبليغ عبر الإنترنت.",
      ary: "البوابة الوطنية ديال الشكايات: دير الشكاية ولا التبليغ عبر الأنترنيت.",
      zgh: "ⵜⴰⵡⵡⵓⵔⵜ ⵏ ⵜⵛⴽⴰⵢⵉⵏ: ⴰⵡⵉ ⵜⴰⵛⴽⴰⵢⵜ ⵙ Internet.",
      en: "National complaints portal: file a complaint or a report online.",
      fr: "Portail national des plaintes : dépôt de plainte ou signalement en ligne.",
    },
  },
};

/** Display names of the national entries (no province): the emergency numbers and the complaints portal. */
export const nationalNames: Record<string, Localized> = {
  police: {
    ar: "الشرطة — رقم النجدة الوطني",
    ary: "البوليس — نمرة النجدة الوطنية",
    zgh: "ⴱⵓⵍⵉⵙ (19)",
    en: "Police — national emergency number",
    fr: "Police secours — numéro d'urgence national",
  },
  gendarmerie: {
    ar: "الدرك الملكي — رقم النجدة الوطني",
    ary: "الدرك الملكي — نمرة النجدة الوطنية",
    zgh: "ⵜⴰⵊⴰⵏⴷⴰⵔⵎⵉⵜ ⵜⴰⴳⵍⴷⴰⵏⵜ (177)",
    en: "Royal Gendarmerie — national emergency number",
    fr: "Gendarmerie Royale — numéro d'urgence national",
  },
  online_portal: {
    ar: "شكاية.ما — البوابة الوطنية للشكايات (Chikaya.ma)",
    ary: "شكاية.ما — البوابة الوطنية ديال الشكايات (Chikaya.ma)",
    zgh: "Chikaya.ma — ⵜⴰⵡⵡⵓⵔⵜ ⵏ ⵜⵛⴽⴰⵢⵉⵏ",
    en: "Chikaya.ma — national complaints portal",
    fr: "Chikaya.ma — portail national des plaintes",
  },
};

/** Short labels for the service-type filter. */
export const serviceTypeLabels: Partial<Record<ServiceType, Localized>> = {
  prosecutor: directoryCategories.court.label,
  hospital: directoryCategories.hospital.label,
  police: directoryCategories.police.label,
  gendarmerie: directoryCategories.gendarmerie.label,
  entraide_nationale: directoryCategories.entraide_nationale.label,
  listening_center: directoryCategories.youth_listening_center.label,
  human_rights: directoryCategories.human_rights.label,
  ngo: directoryCategories.association.label,
  online_portal: directoryCategories.online_portal.label,
};
