/** `ary`: Moroccan Darija (Arabic script). `zgh`: Standard Moroccan Amazigh (Tifinagh). */
export type Locale = "ar" | "ary" | "zgh" | "en" | "fr";

/** A multi-line hero title; `highlight` is rendered in the accent color wherever it appears. */
export interface Headline {
    lines: string[];
    highlight?: string;
}

export interface LegalSource {
    label: string;
    reference: string;
    url?: string;
}

export interface ViolenceType {
    id: string;
    slug: string;
    order: number;
    /** Short filter/eyebrow label, e.g. "رقمي". */
    category: string;
    title: string;
    summary: string;
    headline: Headline;
    lead: string;
    readingMinutes: number;
    definition: string;
    warningSignsIntro: string;
    warningSigns: string[];
    example: string;
    whatToDoIntro: string;
    whatToDo: string[];
    reminder: string;
    source: LegalSource;
    /** ISO date. Undefined means the content is still awaiting expert review. */
    lastReviewedAt?: string;
}

export interface RightTopic {
    id: string;
    slug: string;
    order: number;
    category: string;
    title: string;
    summary: string;
    body: string[];
    steps?: string[];
    source: LegalSource;
    lastReviewedAt?: string;
}

export interface PathwayStep {
    id: string;
    order: number;
    title: string;
    description: string;
    helpLabel: string;
    helpText: string;
}

export type ServiceType =
    | "listening_center"
    | "police"
    | "gendarmerie"
    | "prosecutor"
    | "women_unit"
    | "ngo"
    | "hospital"
    | "entraide_nationale"
    | "human_rights"
    | "online_portal";

/** How the listing was sourced (shown as a badge). This is not an Amane verification. */
export type ServiceSourceType = "official_source" | "institutional" | "in_law";

export type ServiceAction =
    | { kind: "call"; phone: string }
    | { kind: "link"; url: string; label: string };

export interface SupportService {
    id: string;
    name: string;
    type: ServiceType;
    /** Human label for the kind of help, e.g. "استماع وتوجيه". */
    serviceLabel: string;
    scope: "national" | "local";
    /** Overrides the default location line ("وطني" or the city name). */
    locationLabel?: string;
    /** Region/city ids; empty for national services. */
    region: string;
    city: string;
    description: string;
    action: ServiceAction;
    /** Every phone number of the listing (the first one is `action`'s). */
    phones?: string[];
    email?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    sourceType: ServiceSourceType;
    source: LegalSource;
    /** True only once the Amane team has confirmed the contact details. */
    verified: boolean;
    verifiedAt?: string;
}

export interface Region {
    id: string;
    name: string;
}

export interface MapCity {
    id: string;
    name: string;
}

export interface Stat {
    id: string;
    label: string;
    value: number;
    suffix?: string;
}

export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    /** Plain text (may contain line breaks); never rendered as HTML. */
    content: string;
}

export interface NavItem {
    href: string;
    label: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

/* ---------------------------------------------------------------------------
 * Anonymous street-level harassment map.
 * Positions are always snapped to a ~150 m grid cell before they leave the device;
 * the UI only ever receives aggregated cells (3+ published reports), never reports.
 * ------------------------------------------------------------------------- */

/** Coarse report band. Cells below the minimum (3 published reports) are never returned. */
export type ReportBand = "1-2" | "3-5" | "6-10" | "11+";

export type HarassmentCategoryId =
    | "verbal"
    | "following"
    | "unwanted-contact"
    | "work-study";
/** Time of day — never a date or an hour. */
export type HarassmentPeriodId = "morning" | "afternoon" | "evening" | "night";
export type HarassmentReportStatus = "published" | "pending" | "hidden";

export interface HarassmentCategory {
    id: HarassmentCategoryId;
    label: string;
    description: string;
}

export interface HarassmentPeriod {
    id: HarassmentPeriodId;
    label: string;
}

export interface HarassmentFilters {
    category: HarassmentCategoryId | "all";
    period: HarassmentPeriodId | "all";
}

/** One anonymous report. Lives in the data layer only — the UI never receives it. */
export interface HarassmentReport {
    id: string;
    cellId: string;
    /** Snapped cell centre — never the exact point. */
    lat: number;
    lng: number;
    category: HarassmentCategoryId;
    period: HarassmentPeriodId;
    /** ISO week, e.g. "2026-W41" — no day or time. */
    createdWeek: string;
    status: HarassmentReportStatus;
}

/** Public aggregate for one grid cell that reached the publication threshold. */
export interface HarassmentCell {
    cellId: string;
    centerLat: number;
    centerLng: number;
    band: ReportBand;
    /** Most reported categories first; never with counts. */
    topCategories: HarassmentCategoryId[];
    /** Most reported times of day first. */
    periods: HarassmentPeriodId[];
    /** A broad public landmark ("city centre", "train station area") — never an address. */
    label?: string;
    cityId: string;
}

/** A grid cell position. Produced by `snapToCell`; the exact point is discarded. */
export interface SnappedPosition {
    cellId: string;
    lat: number;
    lng: number;
}

export interface MapBounds {
    south: number;
    west: number;
    north: number;
    east: number;
}

/** A broad public area offered by the no-map picker (e.g. "city centre"). */
export interface HarassmentArea {
    id: string;
    label: string;
    lat: number;
    lng: number;
}

export interface HarassmentCity {
    id: string;
    name: string;
    lat: number;
    lng: number;
    areas: HarassmentArea[];
}

/** City-level roll-up used by the home page's map preview (one marker per city centre). */
export interface HarassmentCityArea {
    cityId: string;
    name: string;
    lat: number;
    lng: number;
    /** Highest band among the city's published cells. */
    band: ReportBand;
    cellCount: number;
}

export interface HarassmentSummary {
    citiesRepresented: number;
    bands: ReportBand[];
    categoriesCovered: number;
    minimumReports: number;
}

export interface GuidanceLink {
    id: string;
    href: string;
    title: string;
    description: string;
}

/** Everything the anonymous form may collect. No free text, no exact location. */
export interface HarassmentReportInput {
    position: SnappedPosition;
    category: HarassmentCategoryId;
    period: HarassmentPeriodId;
    consent: boolean;
}

export interface HarassmentReportResult {
    /** New reports always wait for verification before they can count towards a cell. */
    status: "pending";
}

export interface FlagCellResult {
    status: "received" | "already-flagged";
}
