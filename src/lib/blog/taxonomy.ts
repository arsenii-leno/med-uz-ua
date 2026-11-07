import { clinicImageAssets } from "../assets";

/**
 * Editorial taxonomy of the patient-education articles.
 *
 * Every article belongs to one editorial `category` (used by the blog index
 * filter) and bridges to one clinic `service` (used by the conversion card,
 * the appointment-form telemetry and the service-page article hubs). Both use
 * the same identifiers so a single registry can describe them.
 */
export const ARTICLE_SERVICE_IDS = [
  "pediatric",
  "adult",
  "programs",
  "surgical",
  "optics",
] as const;

export type ArticleServiceId = (typeof ARTICLE_SERVICE_IDS)[number];

export interface ArticleServiceDefinition {
  readonly id: ArticleServiceId;
  /** Short label for filter chips and eyebrows. */
  readonly label: string;
  /** Full clinic service name. */
  readonly title: string;
  /** Canonical, trailing-slash path of the service landing page. */
  readonly serviceUrl: string;
  /** Value forwarded to the appointment form and the GTM dataLayer. */
  readonly formServiceType: string;
  /** Owner-supplied public image used for OpenGraph previews. */
  readonly ogImage: string;
}

export const ARTICLE_SERVICES: Readonly<
  Record<ArticleServiceId, ArticleServiceDefinition>
> = {
  pediatric: {
    id: "pediatric",
    label: "Діти",
    title: "Дитяча офтальмологія",
    serviceUrl: "/services/pediatric/",
    formServiceType: "pediatric",
    ogImage: clinicImageAssets.pediatricExamination.src,
  },
  adult: {
    id: "adult",
    label: "Доросла діагностика",
    title: "Комплексна діагностика зору",
    serviceUrl: "/services/adult/",
    formServiceType: "adult",
    ogImage: clinicImageAssets.adultExamination.src,
  },
  programs: {
    id: "programs",
    label: "Апаратне лікування",
    title: "Апаратне лікування та зорова терапія",
    serviceUrl: "/services/programs/",
    formServiceType: "programs",
    ogImage: clinicImageAssets.doctorInCabinet.src,
  },
  surgical: {
    id: "surgical",
    label: "Хірургія",
    title: "Хірургічний та амбулаторний супровід",
    serviceUrl: "/services/surgical/",
    formServiceType: "surgical",
    ogImage: clinicImageAssets.diagnosticConsultation.src,
  },
  optics: {
    id: "optics",
    label: "Оптика",
    title: "Оптика та контактні лінзи",
    serviceUrl: "/shop/",
    formServiceType: "optics",
    ogImage: "/images/artificial/shop-editorial-eyewear.jpg",
  },
};

export const BLOG_BASE_PATH = "/blog/" as const;
export const BLOG_TITLE = "Статті про здоров’я очей" as const;

/** Trailing-slash URL path of an article, matching the static build output. */
export function articlePath(slug: string): string {
  return `${BLOG_BASE_PATH}${slug}/`;
}

export function normalizeServicePath(path: string): string {
  const withoutTrailingSlash = path.replace(/\/+$/, "");
  return withoutTrailingSlash.length === 0 ? "/" : withoutTrailingSlash;
}
