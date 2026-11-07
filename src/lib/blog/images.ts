import type { ArticleServiceId } from "./taxonomy";

/**
 * Curated, visually audited image library for articles
 * (`src/assets/articles/`).
 *
 * Files are copies of owner-supplied clinic photographs and of product
 * packshots already used by the shop catalogue (`src/content/products`).
 * Keeping them under `src/assets` lets Astro emit responsive WebP variants
 * and exact width/height (no layout shift), instead of serving the original
 * public JPEGs (up to 750 KB) unmodified.
 *
 * `scene` records only what is visible in the frame, so editors can choose an
 * honest illustration. It makes no treatment, outcome or authorship claim.
 * An article may only reference a file listed here (enforced by the schema).
 */
export interface ArticleImageDefinition {
  readonly scene: string;
  /**
   * CSS object-position that keeps faces and the subject in frame when the
   * image is cropped to the hero (4:3) or card (16:10) aspect ratio.
   */
  readonly focalPoint: string;
  readonly provenance: "owner-supplied-clinic-photo" | "shop-catalogue-packshot";
  readonly sourcePath: `/images/${string}`;
}

export const ARTICLE_IMAGE_LIBRARY = {
  "clinic-child-eye-chart.jpg": {
    focalPoint: "55% 62%",
    scene: "A young child points at a pictogram eye chart in the clinic office.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/new/child_1.jpg",
  },
  "clinic-doctor-with-boy.jpg": {
    focalPoint: "50% 78%",
    scene: "The ophthalmologist stands with a boy next to the autorefractor.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/new/diag3_1.jpg",
  },
  "clinic-doctor-with-schoolgirl.jpg": {
    focalPoint: "50% 30%",
    scene: "The ophthalmologist with a school-age girl in the clinic.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/new/selfi2_1.jpg",
  },
  "clinic-child-autorefractometry.jpg": {
    focalPoint: "50% 45%",
    scene: "A child on a parent's lap during autorefractometry with the doctor.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/clinic/doctor-in-cabinet.jpg",
  },
  "clinic-trial-frame-fitting.jpg": {
    focalPoint: "50% 22%",
    scene: "The doctor adjusts a trial frame on an adult patient.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/new/diag2_1.jpg",
  },
  "clinic-slit-lamp-senior-patient.jpg": {
    focalPoint: "50% 28%",
    scene: "An older man seated at the slit lamp while the doctor examines him.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/clinic/diagnostics-device.jpg",
  },
  "clinic-slit-lamp-examination.jpg": {
    focalPoint: "50% 30%",
    scene: "Slit-lamp examination of a patient, the doctor holding the eyelid.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/clinic/examination-process.jpg",
  },
  "clinic-doctor-at-slit-lamp.jpg": {
    focalPoint: "50% 35%",
    scene: "The ophthalmologist looks through the slit-lamp eyepieces.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/doctors/doctor-archive-13.jpg",
  },
  "clinic-trial-lens-set-collage.jpg": {
    focalPoint: "50% 50%",
    scene: "Collage: the doctor, a trial lens set and a trial frame.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/doctors/doctor-archive-22.jpg",
  },
  "clinic-diagnostics-collage.jpg": {
    focalPoint: "50% 50%",
    scene: "Collage: trial lenses, autorefractor, the doctor and a fundus image.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/doctors/doctor-archive-24.jpg",
  },
  "clinic-equipment-collage.jpg": {
    focalPoint: "50% 50%",
    scene: "Collage: trial lenses, autorefractor and the doctor at the slit lamp.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/doctors/doctor-miroslava-suboty.jpeg",
  },
  "doctor-miroslava-leno-portrait.jpg": {
    focalPoint: "50% 20%",
    scene: "Studio portrait of the chief physician.",
    provenance: "owner-supplied-clinic-photo",
    sourcePath: "/images/clinic/doctor-miroslava-portrait.jpg",
  },
  "catalog-frame-round-tortoise.jpg": {
    focalPoint: "50% 50%",
    scene: "Round tortoiseshell optical frame on a grey background.",
    provenance: "shop-catalogue-packshot",
    sourcePath: "/images/shop/frames/frame-vido-round-8.jpg",
  },
  "catalog-frame-lightweight.jpg": {
    focalPoint: "50% 50%",
    scene: "Lightweight metal optical frame on a white background.",
    provenance: "shop-catalogue-packshot",
    sourcePath: "/images/shop/frames/frame-pro-lightweight-11.jpg",
  },
  "catalog-toric-contact-lenses.jpg": {
    focalPoint: "50% 50%",
    scene: "Retail box of toric (astigmatism) soft contact lenses.",
    provenance: "shop-catalogue-packshot",
    sourcePath: "/images/shop/lenses/lens-air-optix-astigmatism-9.jpg",
  },
  "catalog-lens-case-and-solution.jpg": {
    focalPoint: "50% 60%",
    scene: "Contact-lens case with a bottle of multipurpose solution.",
    provenance: "shop-catalogue-packshot",
    sourcePath: "/images/shop/care/care-lens-case-12.jpg",
  },
  "catalog-lens-solution.jpg": {
    focalPoint: "50% 50%",
    scene: "Bottle of contact-lens multipurpose solution.",
    provenance: "shop-catalogue-packshot",
    sourcePath: "/images/shop/care/care-biotrue-solution-1.jpg",
  },
  "catalog-sunglasses.jpg": {
    focalPoint: "50% 50%",
    scene: "Black wayfarer-style sunglasses on a white background.",
    provenance: "shop-catalogue-packshot",
    sourcePath: "/images/shop/sunglasses/sunglass-polo-club-wayfarer-10.jpg",
  },
} as const satisfies Readonly<Record<string, ArticleImageDefinition>>;

export type ArticleImageFile = keyof typeof ARTICLE_IMAGE_LIBRARY;

/**
 * Editorial defaults per category, mirroring `clinicImageAssets` used on the
 * service pages (optics uses a catalogue frame packshot).
 */
export const CATEGORY_DEFAULT_IMAGES: Readonly<
  Record<ArticleServiceId, ArticleImageFile>
> = {
  pediatric: "clinic-child-eye-chart.jpg",
  adult: "clinic-trial-frame-fitting.jpg",
  programs: "clinic-child-autorefractometry.jpg",
  surgical: "clinic-doctor-with-boy.jpg",
  optics: "catalog-frame-round-tortoise.jpg",
};

export function isArticleImagePath(path: string): boolean {
  const fileName = path.split("/").pop() ?? "";
  return (
    path.includes("assets/articles/") &&
    Object.prototype.hasOwnProperty.call(ARTICLE_IMAGE_LIBRARY, fileName)
  );
}

/**
 * Resolves the library entry for an optimised image. Astro keeps the original
 * file stem as the prefix of emitted asset names (`/_astro/<stem>.<hash>.jpg`)
 * and of dev URLs, so the stem identifies the source file.
 */
export function getArticleImageFocalPoint(src: { readonly src: string }): string {
  const fileName = src.src.split("?")[0]?.split("/").pop() ?? "";
  const stem = fileName.split(".")[0] ?? "";
  const entry = Object.entries(ARTICLE_IMAGE_LIBRARY).find(
    ([name]) => name.replace(/\.[a-z]+$/i, "") === stem,
  );
  return entry?.[1].focalPoint ?? "50% 50%";
}

/** Ukrainian alt text must name the city so image search ties it to Uzhhorod. */
export const REQUIRED_ALT_LOCATION = "Ужгород" as const;
