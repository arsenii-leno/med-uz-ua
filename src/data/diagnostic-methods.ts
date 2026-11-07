import type { MedicalPriceId } from "./medical-prices";

/**
 * Canonical registry of examinations and procedures that articles may
 * reference. Articles cite a method by `code`; the display name and the
 * official price-list entry are resolved here so that prose never carries a
 * hard-coded price and a renamed or re-priced item changes in one place.
 *
 * `priceId` is omitted for techniques the price list does not itemise (for
 * example, a cycloplegic refraction is a way of performing refraction, not a
 * separately billed service). Such methods render without a price.
 */
export interface DiagnosticMethodDefinition {
  readonly name: string;
  readonly priceId?: MedicalPriceId;
}

export const DIAGNOSTIC_METHOD_CODES = [
  "visometry",
  "autorefractometry",
  "keratorefractometry",
  "retinoscopy",
  "cycloplegic-refraction",
  "biomicroscopy",
  "ophthalmoscopy",
  "tonometry",
  "tonometry-transpalpebral",
  "hirschberg-test",
  "binocular-vision-assessment",
  "color-vision-test",
  "schirmer-test",
  "dry-eye-tests",
  "lacrimal-patency-tests",
  "demodex-microscopy",
  "bacterial-culture",
  "spectacle-selection",
  "toric-spectacle-selection",
  "contact-lens-fitting",
  "contact-lens-training",
  "foreign-body-removal",
  "chalazion-injection",
  "eyelid-massage",
  "lacrimal-probing",
] as const;

export type DiagnosticMethodCode = (typeof DIAGNOSTIC_METHOD_CODES)[number];

export const DIAGNOSTIC_METHODS: Readonly<
  Record<DiagnosticMethodCode, DiagnosticMethodDefinition>
> = {
  visometry: { name: "Візометрія — перевірка гостроти зору", priceId: 9 },
  autorefractometry: {
    name: "Комп’ютерна авторефрактометрія",
    priceId: 7,
  },
  keratorefractometry: {
    name: "Автокераторефрактометрія — рефракція та кривизна рогівки",
    priceId: 8,
  },
  retinoscopy: { name: "Ретиноскопія (скіаскопія)", priceId: 17 },
  "cycloplegic-refraction": {
    name: "Рефракція після розширення зіниці (циклоплегія)",
  },
  biomicroscopy: {
    name: "Біомікроскопія на щілинній лампі",
    priceId: 11,
  },
  ophthalmoscopy: {
    name: "Офтальмоскопія — огляд очного дна асферичною лінзою",
    priceId: 14,
  },
  tonometry: {
    name: "Тонометрія — вимірювання внутрішньоочного тиску",
    priceId: 10,
  },
  "tonometry-transpalpebral": {
    name: "Транспальпебральна тонометрія через повіку",
    priceId: 19,
  },
  "hirschberg-test": {
    name: "Визначення кута косоокості за Гіршбергом",
    priceId: 25,
  },
  "binocular-vision-assessment": {
    name: "Оцінка бінокулярного зору, конвергенції та акомодації",
  },
  "color-vision-test": {
    name: "Перевірка кольоровідчуття за таблицями Рабкіна",
    priceId: 26,
  },
  "schirmer-test": { name: "Тест Ширмера", priceId: 27 },
  "dry-eye-tests": { name: "Тести на синдром сухого ока", priceId: 33 },
  "lacrimal-patency-tests": {
    name: "Канальцева та сльозоносова проби",
    priceId: 32,
  },
  "demodex-microscopy": {
    name: "Мікроскопія вій на демодекс",
    priceId: 39,
  },
  "bacterial-culture": {
    name: "Бактеріологічний посів з ока з антибіотикограмою",
    priceId: 38,
  },
  "spectacle-selection": {
    name: "Підбір окулярів (сферичних)",
    priceId: 20,
  },
  "toric-spectacle-selection": {
    name: "Підбір окулярів при астигматизмі (сфероциліндричних)",
    priceId: 21,
  },
  "contact-lens-fitting": { name: "Підбір контактних лінз", priceId: 22 },
  "contact-lens-training": {
    name: "Навчання одяганню, зніманню та догляду за лінзами",
    priceId: 23,
  },
  "foreign-body-removal": {
    name: "Видалення поверхневого стороннього тіла рогівки чи кон’юнктиви",
    priceId: 24,
  },
  "chalazion-injection": {
    name: "Ін’єкція препарату в ділянку халязіона",
    priceId: 28,
  },
  "eyelid-massage": { name: "Масаж повік", priceId: 29 },
  "lacrimal-probing": {
    name: "Зондування слізних каналів",
    priceId: 30,
  },
};
