import { locales, type Localized, type Translatable } from "@/lib/i18n";
import type { LegalSource } from "@/types";

// PLACEHOLDER – wording drafted for the prototype from the project's official "Source 2" (international
// framework on women's rights). `ary` and `zgh` need native review (see TRANSLATION_REVIEW.md): `zgh` uses
// the official French names and sentences where no established Tifinagh wording exists.

export type InternationalInstrumentKind = "charter" | "declaration" | "convention" | "covenants" | "conference";

export interface InternationalInstrument {
  id: string;
  year: number;
  /** Full date when the source gives one (e.g. "18 December 1979"). */
  dateLabel?: string;
  kind: InternationalInstrumentKind;
  title: string;
  /** What the instrument or milestone is about, in one short sentence. */
  focus: string;
  /** Official instrument or body; `url` is only set once it answered HTTP 200. */
  source: LegalSource;
}

export interface InternationalFrameworkCopy {
  title: string;
  lead: string;
  note: string;
}

const text = (ar: string, ary: string, zgh: string, en: string, fr: string): Localized => ({ ar, ary, zgh, en, fr });

const bodies = {
  un: text("الأمم المتحدة", "الأمم المتحدة", "Nations Unies", "United Nations", "Nations Unies"),
  treaties: text(
    "مجموعة معاهدات الأمم المتحدة",
    "مجموعة معاهدات الأمم المتحدة",
    "Collection des traités des Nations Unies",
    "United Nations Treaty Collection",
    "Collection des traités des Nations Unies",
  ),
  ohchr: text(
    "المفوضية السامية للأمم المتحدة لحقوق الإنسان",
    "المفوضية السامية للأمم المتحدة لحقوق الإنسان",
    "Haut-Commissariat des Nations Unies aux droits de l’homme (HCDH)",
    "UN Human Rights Office (OHCHR)",
    "Haut-Commissariat des Nations Unies aux droits de l’homme (HCDH)",
  ),
  unWomen: text("هيئة الأمم المتحدة للمرأة", "هيئة الأمم المتحدة للمرأة", "ONU Femmes", "UN Women", "ONU Femmes"),
  unfpa: text(
    "صندوق الأمم المتحدة للسكان",
    "صندوق الأمم المتحدة للسكان",
    "Fonds des Nations Unies pour la population (UNFPA)",
    "United Nations Population Fund (UNFPA)",
    "Fonds des Nations Unies pour la population (UNFPA)",
  ),
};

const worldConferencesName = text(
  "المؤتمرات العالمية للمرأة",
  "المؤتمرات العالمية للمرا",
  "Conférences mondiales sur les femmes",
  "World Conferences on Women",
  "Conférences mondiales sur les femmes",
);

const joinLocalized = (first: Localized, second: Localized, separator: string): Localized =>
  Object.fromEntries(locales.map((locale) => [locale, `${first[locale]}${separator}${second[locale]}`])) as Localized;

interface InstrumentInput {
  id: string;
  year: number;
  dateLabel?: Localized;
  kind: InternationalInstrumentKind;
  title: Localized;
  focus: Localized;
  body: Localized;
  /** Name shown in the source label; defaults to the instrument title. */
  sourceName?: Localized;
  url: string;
}

function instrument(input: InstrumentInput): Translatable<InternationalInstrument> {
  const year = String(input.year);
  const when = input.dateLabel ?? text(year, year, year, year, year);
  return {
    id: input.id,
    year: input.year,
    ...(input.dateLabel ? { dateLabel: input.dateLabel } : {}),
    kind: input.kind,
    title: input.title,
    focus: input.focus,
    source: {
      label: joinLocalized(input.body, input.sourceName ?? input.title, " — "),
      reference: joinLocalized(input.title, when, ", "),
      url: input.url,
    },
  };
}

export const internationalFramework: Translatable<InternationalInstrument>[] = [
  instrument({
    id: "un-charter-1945",
    year: 1945,
    kind: "charter",
    title: text(
      "ميثاق الأمم المتحدة",
      "ميثاق الأمم المتحدة",
      "Charte des Nations Unies",
      "Charter of the United Nations",
      "Charte des Nations Unies",
    ),
    focus: text(
      "المساواة بين الجنسين وكرامة الإنسان.",
      "المساواة بين الجنسين وكرامة الإنسان.",
      "Égalité entre les sexes et dignité humaine.",
      "Equality between the sexes and human dignity.",
      "Égalité entre les sexes et dignité humaine.",
    ),
    body: bodies.un,
    url: "https://www.un.org/en/about-us/un-charter",
  }),
  instrument({
    id: "udhr-1948",
    year: 1948,
    kind: "declaration",
    title: text(
      "الإعلان العالمي لحقوق الإنسان",
      "الإعلان العالمي لحقوق الإنسان",
      "Déclaration universelle des droits de l’homme",
      "Universal Declaration of Human Rights",
      "Déclaration universelle des droits de l’homme",
    ),
    focus: text(
      "عدم التمييز والمادة 21 (المشاركة في الشؤون العامة).",
      "عدم التمييز والمادة 21 (المشاركة فالشؤون العامة).",
      "Non-discrimination et article 21 (participation aux affaires publiques).",
      "Non-discrimination and Article 21 (participation in public affairs).",
      "Non-discrimination et article 21 (participation aux affaires publiques).",
    ),
    body: bodies.un,
    url: "https://www.un.org/en/about-us/universal-declaration-of-human-rights",
  }),
  instrument({
    id: "political-rights-of-women-1952",
    year: 1952,
    kind: "convention",
    title: text(
      "الاتفاقية بشأن الحقوق السياسية للمرأة",
      "الاتفاقية بخصوص الحقوق السياسية للمرا",
      "Convention sur les droits politiques de la femme",
      "Convention on the Political Rights of Women",
      "Convention sur les droits politiques de la femme",
    ),
    focus: text(
      "حق التصويت والترشح وتقلد المناصب العامة.",
      "الحق فالتصويت والترشح وتولّي المناصب العامة.",
      "Droit de vote, d’éligibilité et d’accès aux fonctions publiques.",
      "The right to vote, to stand for election and to hold public office.",
      "Droit de vote, d’éligibilité et d’accès aux fonctions publiques.",
    ),
    body: bodies.treaties,
    url: "https://treaties.un.org/pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVI-1&chapter=16&clang=_en",
  }),
  instrument({
    id: "nationality-of-married-women-1957",
    year: 1957,
    kind: "convention",
    title: text(
      "الاتفاقية الخاصة بجنسية المرأة المتزوجة",
      "الاتفاقية الخاصة بجنسية المرا المتزوجة",
      "Convention sur la nationalité de la femme mariée",
      "Convention on the Nationality of Married Women",
      "Convention sur la nationalité de la femme mariée",
    ),
    focus: text(
      "حق المرأة في الاحتفاظ بجنسيتها.",
      "حق المرا باش تحتافظ بجنسيتها.",
      "Droit de la femme de conserver sa nationalité.",
      "A woman’s right to keep her nationality.",
      "Droit de la femme de conserver sa nationalité.",
    ),
    body: bodies.treaties,
    url: "https://treaties.un.org/pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVI-2&chapter=16&clang=_en",
  }),
  instrument({
    id: "consent-to-marriage-1962",
    year: 1962,
    kind: "convention",
    title: text(
      "اتفاقية الرضا بالزواج والحد الأدنى لسن الزواج",
      "اتفاقية الرضا بالزواج والحد الأدنى لسن الزواج",
      "Convention sur le consentement au mariage, l’âge minimum du mariage et l’enregistrement des mariages",
      "Convention on Consent to Marriage, Minimum Age for Marriage and Registration of Marriages",
      "Convention sur le consentement au mariage, l’âge minimum du mariage et l’enregistrement des mariages",
    ),
    focus: text(
      "الرضا الكامل وتحديد سن الزواج والتسجيل الرسمي.",
      "الرضا الكامل وتحديد سن الزواج والتسجيل الرسمي.",
      "Consentement complet, fixation d’un âge minimum du mariage et enregistrement officiel.",
      "Full consent, a set minimum age for marriage and official registration.",
      "Consentement complet, fixation d’un âge minimum du mariage et enregistrement officiel.",
    ),
    body: bodies.ohchr,
    url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-consent-marriage-minimum-age-marriage-and",
  }),
  instrument({
    id: "international-covenants-1966",
    year: 1966,
    kind: "covenants",
    title: text(
      "العهدان الدوليان للحقوق الاقتصادية والاجتماعية والثقافية والمدنية والسياسية",
      "العهدان الدوليان للحقوق الاقتصادية والاجتماعية والثقافية والمدنية والسياسية",
      "Pactes internationaux relatifs aux droits économiques, sociaux et culturels et aux droits civils et politiques",
      "International Covenants on Economic, Social and Cultural Rights and on Civil and Political Rights",
      "Pactes internationaux relatifs aux droits économiques, sociaux et culturels et aux droits civils et politiques",
    ),
    focus: text(
      "الفصل الثالث المشترك لضمان المساواة.",
      "الفصل الثالث المشترك اللي كيضمن المساواة.",
      "Troisième partie commune, qui garantit l’égalité.",
      "The shared third part, guaranteeing equality.",
      "Troisième partie commune, qui garantit l’égalité.",
    ),
    body: bodies.ohchr,
    sourceName: text(
      "العهد الدولي الخاص بالحقوق الاقتصادية والاجتماعية والثقافية",
      "العهد الدولي الخاص بالحقوق الاقتصادية والاجتماعية والثقافية",
      "Pacte international relatif aux droits économiques, sociaux et culturels",
      "International Covenant on Economic, Social and Cultural Rights",
      "Pacte international relatif aux droits économiques, sociaux et culturels",
    ),
    url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/international-covenant-economic-social-and-cultural-rights",
  }),
  instrument({
    id: "cedaw-1979",
    year: 1979,
    dateLabel: text("18 ديسمبر 1979", "18 دجنبر 1979", "18 décembre 1979", "18 December 1979", "18 décembre 1979"),
    kind: "convention",
    title: text(
      "اتفاقية القضاء على جميع أشكال التمييز ضد المرأة «سيداو» (CEDAW)",
      "اتفاقية القضاء على جميع أشكال التمييز ضد المرا «سيداو» (CEDAW)",
      "Convention sur l’élimination de toutes les formes de discrimination à l’égard des femmes (CEDAW)",
      "Convention on the Elimination of All Forms of Discrimination against Women (CEDAW)",
      "Convention sur l’élimination de toutes les formes de discrimination à l’égard des femmes (CEDAW)",
    ),
    focus: text(
      "اعتُمدت في 18 ديسمبر 1979 وتضم 30 مادة.",
      "تعتمدات ف 18 دجنبر 1979 وفيها 30 مادة.",
      "Adoptée le 18 décembre 1979, elle compte 30 articles.",
      "Adopted on 18 December 1979, it has 30 articles.",
      "Adoptée le 18 décembre 1979, elle compte 30 articles.",
    ),
    body: bodies.ohchr,
    url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women",
  }),
  instrument({
    id: "mexico-city-1975",
    year: 1975,
    kind: "conference",
    title: text(
      "مؤتمر مكسيكو سيتي",
      "مؤتمر مكسيكو سيتي",
      "Conférence de Mexico",
      "Mexico City Conference",
      "Conférence de Mexico",
    ),
    focus: text(
      "السنة الدولية للمرأة وخطة العمل العالمية.",
      "السنة الدولية للمرا وخطة العمل العالمية.",
      "Année internationale de la femme et Plan d’action mondial.",
      "International Women’s Year and the World Plan of Action.",
      "Année internationale de la femme et Plan d’action mondial.",
    ),
    body: bodies.unWomen,
    sourceName: worldConferencesName,
    url: "https://www.unwomen.org/en/how-we-work/intergovernmental-support/world-conferences-on-women",
  }),
  instrument({
    id: "copenhagen-1980",
    year: 1980,
    kind: "conference",
    title: text(
      "مؤتمر كوبنهاغن",
      "مؤتمر كوبنهاغن",
      "Conférence de Copenhague",
      "Copenhagen Conference",
      "Conférence de Copenhague",
    ),
    focus: text(
      "القضاء على الصور النمطية وتعزيز وصول الفتيات للتعليم والمهن.",
      "القضاء على الصور النمطية وتشجيع وصول البنات للتعليم والمهن.",
      "Élimination des stéréotypes et promotion de l’accès des filles à l’éducation et aux professions.",
      "Eliminating stereotypes and promoting girls’ access to education and professions.",
      "Élimination des stéréotypes et promotion de l’accès des filles à l’éducation et aux professions.",
    ),
    body: bodies.unWomen,
    sourceName: worldConferencesName,
    url: "https://www.unwomen.org/en/how-we-work/intergovernmental-support/world-conferences-on-women",
  }),
  instrument({
    id: "nairobi-1985",
    year: 1985,
    kind: "conference",
    title: text(
      "المؤتمر العالمي للمرأة في نيروبي",
      "المؤتمر العالمي للمرا فنيروبي",
      "Conférence mondiale sur les femmes de Nairobi",
      "World Conference on Women, Nairobi",
      "Conférence mondiale sur les femmes de Nairobi",
    ),
    focus: text(
      "«الاستراتيجية المستقبلية» والتقييم كل 5 سنوات.",
      "«الاستراتيجية المستقبلية» والتقييم كل 5 سنين.",
      "« Stratégies prospectives » et évaluation tous les 5 ans.",
      "The “Forward-looking Strategies” and an assessment every 5 years.",
      "« Stratégies prospectives » et évaluation tous les 5 ans.",
    ),
    body: bodies.unWomen,
    sourceName: worldConferencesName,
    url: "https://www.unwomen.org/en/how-we-work/intergovernmental-support/world-conferences-on-women",
  }),
  instrument({
    id: "cairo-icpd-1994",
    year: 1994,
    kind: "conference",
    title: text(
      "المؤتمر العالمي للسكان والتنمية بالقاهرة",
      "المؤتمر العالمي للسكان والتنمية فالقاهرة",
      "Conférence internationale sur la population et le développement, Le Caire",
      "International Conference on Population and Development, Cairo",
      "Conférence internationale sur la population et le développement, Le Caire",
    ),
    focus: text(
      "تعليم المرأة والتمكين في التنمية.",
      "تعليم المرا والتمكين فالتنمية.",
      "Éducation des femmes et autonomisation dans le développement.",
      "Women’s education and empowerment in development.",
      "Éducation des femmes et autonomisation dans le développement.",
    ),
    body: bodies.unfpa,
    url: "https://www.unfpa.org/icpd",
  }),
  instrument({
    id: "beijing-1995",
    year: 1995,
    kind: "conference",
    title: text(
      "المؤتمر العالمي الرابع ببكين",
      "المؤتمر العالمي الرابع ببيكين",
      "Quatrième Conférence mondiale sur les femmes, Beijing",
      "Fourth World Conference on Women, Beijing",
      "Quatrième Conférence mondiale sur les femmes, Beijing",
    ),
    focus: text(
      "بناء الوعي والتأهيل وبناء القدرات.",
      "بناء الوعي والتأهيل وبناء القدرات.",
      "Sensibilisation, qualification et renforcement des capacités.",
      "Awareness-raising, qualification and capacity building.",
      "Sensibilisation, qualification et renforcement des capacités.",
    ),
    body: bodies.unWomen,
    sourceName: worldConferencesName,
    url: "https://www.unwomen.org/en/how-we-work/intergovernmental-support/world-conferences-on-women",
  }),
];

export const internationalFrameworkCopy: Translatable<InternationalFrameworkCopy> = {
  title: text(
    "الإطار الدولي المتعلق بحقوق المرأة",
    "الإطار الدولي ديال حقوق المرا",
    "Cadre international des droits des femmes",
    "International framework on women’s rights",
    "Cadre international des droits des femmes",
  ),
  lead: text(
    "إلى جانب القانون 103.13 المغربي، توجد مواثيق واتفاقيات ومؤتمرات دولية تتعلق بحقوق المرأة. نعرضها بترتيب الوثيقة المرجعية، لا بترتيب زمني. هذه الصفحة معلومات عامة وليست استشارة قانونية.",
    "حدا القانون 103.13 المغربي، كاينين مواثيق واتفاقيات ومؤتمرات دولية خاصة بحقوق المرا. كنعرضوها بترتيب الوثيقة المرجعية، ماشي بالترتيب الزمني. هاد الصفحة معلومات عامة وماشي استشارة قانونية.",
    "En complément de la loi marocaine 103.13, des textes et conférences internationaux concernent les droits des femmes. Ils sont présentés dans l’ordre du document de référence, et non par ordre chronologique. Cette page donne des informations générales, pas un avis juridique.",
    "Alongside Moroccan Law 103.13, international instruments and conferences deal with women’s rights. They are listed in the order of the reference document, not chronologically. This page is general information, not legal advice.",
    "En complément de la loi marocaine 103.13, des textes et conférences internationaux concernent les droits des femmes. Ils sont présentés dans l’ordre du document de référence, et non par ordre chronologique. Cette page donne des informations générales, pas un avis juridique.",
  ),
  note: text(
    "الملخصات تذكر محور كل وثيقة فقط، ولا تشرح موادها. لفهم وضعك الخاص، يُستحسن طلب المساعدة من مختصة أو مختص.",
    "الملخصات كتذكر غير المحور ديال كل وثيقة، وما كتشرحش المواد ديالها. باش تفهمي وضعيتك، الأحسن تطلبي المساعدة من مختصة ولا مختص.",
    "ⵉⵙⴰⵍⵍⵏ ⵏ ⵓⵙⵙⵓⴼⵓ, ⵓⵔ ⴷ ⴰⵏⵖⵎⵉⵙ ⴰⵣⵔⴼⴰⵏ. Les résumés n’indiquent que l’objet de chaque texte, sans en détailler les articles.",
    "The summaries only state the focus of each instrument and do not explain its provisions. To understand your own situation, it is a good idea to ask a specialist for help.",
    "Les résumés n’indiquent que l’objet de chaque texte, sans en détailler les articles. Pour comprendre votre situation, il est conseillé de demander l’aide d’une ou d’un spécialiste.",
  ),
};
