import {
  internationalFramework,
  internationalFrameworkCopy,
  type InternationalFrameworkCopy,
  type InternationalInstrument,
} from "@/data/international-framework";
import { pathwaySteps } from "@/data/pathway";
import { legalReferenceLinks, rightTopics } from "@/data/rights";
import { directorySource } from "@/data/services";
import { violenceTypes } from "@/data/violence";
import { localize } from "@/lib/i18n";
import type { LegalSource, Locale, PathwayStep, RightTopic, ViolenceType } from "@/types";

/*
 * Editorial content (guides, rights, pathway, sources). It ships with the app because the
 * backend has no content endpoints. Screens read it through these functions only, so it can move to
 * an API later without touching the UI.
 */

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order);

export async function getViolenceTypes(locale: Locale): Promise<ViolenceType[]> {
  return byOrder(localize<ViolenceType[]>(violenceTypes, locale));
}

export async function getViolenceType(slug: string, locale: Locale): Promise<ViolenceType | null> {
  const types = await getViolenceTypes(locale);
  return types.find((type) => type.slug === slug) ?? null;
}

export async function getRightTopics(locale: Locale): Promise<RightTopic[]> {
  return byOrder(localize<RightTopic[]>(rightTopics, locale));
}

export async function getPathwaySteps(locale: Locale): Promise<PathwayStep[]> {
  return byOrder(localize<PathwayStep[]>(pathwaySteps, locale));
}

export interface SourcesContent {
  legalLinks: { label: string; url: string }[];
  international: InternationalInstrument[];
  internationalCopy: InternationalFrameworkCopy;
  directory: LegalSource;
}

export async function getSources(locale: Locale): Promise<SourcesContent> {
  return {
    legalLinks: legalReferenceLinks,
    international: localize<InternationalInstrument[]>(internationalFramework, locale),
    internationalCopy: localize<InternationalFrameworkCopy>(internationalFrameworkCopy, locale),
    directory: localize<LegalSource>(directorySource, locale),
  };
}
