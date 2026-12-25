import { z, type ZodError } from "zod";

import {
  APPOINTMENT_FIELD_ERROR_CODES,
  APPOINTMENT_MIN_SUBMIT_MS,
  appointmentServices,
  dayParts,
  normalizeAppointmentName,
  normalizeAppointmentPhone,
  validateAppointmentName,
  type AppointmentFieldErrorCode,
  type AppointmentFieldErrors,
} from "./appointment-fields.ts";
export * from "./appointment-fields.ts";
const FORM_INVALID_CODE = "FORM_INVALID";
const fieldErrorCodeSet = new Set<string>(
  Object.values(APPOINTMENT_FIELD_ERROR_CODES),
);

function isAppointmentFieldErrorCode(
  value: string,
): value is AppointmentFieldErrorCode {
  return fieldErrorCodeSet.has(value);
}

const appointmentNameSchema = z
  .string({ error: "NAME_REQUIRED" })
  .transform((value, ctx) => {
    const code = validateAppointmentName(value);
    if (code) ctx.addIssue({ code: "custom", message: code });
    return normalizeAppointmentName(value);
  });

const appointmentPhoneSchema = z
  .string({ error: APPOINTMENT_FIELD_ERROR_CODES.phoneRequired })
  .transform((value, context) => {
    const result = normalizeAppointmentPhone(value);

    if (!result.success) {
      context.addIssue({ code: "custom", message: result.code });
      return "";
    }

    return result.value;
  });

export const appointmentSchema = z
  .object({
    name: appointmentNameSchema,
    phone: appointmentPhoneSchema,
    service: z.enum(appointmentServices).default("initial"),
    time: z.enum(dayParts).default("any"),
    products: z
      .array(z.string().regex(/^[a-z0-9-]{1,90}$/))
      .min(1)
      .max(51)
      .optional(),
    website: z.string({ error: FORM_INVALID_CODE }).max(200, {
      error: FORM_INVALID_CODE,
    }),
    elapsedMs: z
      .number({ error: FORM_INVALID_CODE })
      .int({ error: FORM_INVALID_CODE })
      .min(APPOINTMENT_MIN_SUBMIT_MS, { error: FORM_INVALID_CODE })
      .max(Number.MAX_SAFE_INTEGER, { error: FORM_INVALID_CODE }),
    gclid: z.string().max(256).optional(),
    gbraid: z.string().max(256).optional(),
    wbraid: z.string().max(256).optional(),
    utmSource: z.string().max(128).optional(),
    utmMedium: z.string().max(128).optional(),
    utmCampaign: z.string().max(128).optional(),
    utmTerm: z.string().max(128).optional(),
    utmContent: z.string().max(128).optional(),
    pagePath: z.string().max(256).optional(),
  })
  .strict()
  .superRefine(({ website, service, products }, context) => {
    if (website.trim())
      context.addIssue({
        code: "custom",
        message: FORM_INVALID_CODE,
        path: ["website"],
      });
    if (
      (service === "optics") !== Boolean(products) ||
      (products && new Set(products).size !== products.length)
    ) {
      context.addIssue({
        code: "custom",
        message: FORM_INVALID_CODE,
        path: ["products"],
      });
    }
  })
  .transform(({ website: _trap, ...lead }) => lead);

export function getAppointmentFieldErrors(
  error: ZodError,
): AppointmentFieldErrors {
  const fieldErrors: {
    name?: AppointmentFieldErrorCode;
    phone?: AppointmentFieldErrorCode;
  } = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (
      (field === "name" || field === "phone") &&
      fieldErrors[field] === undefined &&
      isAppointmentFieldErrorCode(issue.message)
    ) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}

export type AppointmentRequestInput = z.input<typeof appointmentSchema>;
export type AppointmentInput = z.output<typeof appointmentSchema>;
