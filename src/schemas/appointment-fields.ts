export const APPOINTMENT_MIN_SUBMIT_MS = 500;

export const APPOINTMENT_FIELD_ERROR_CODES = {
  nameRequired: "NAME_REQUIRED",
  nameLength: "NAME_LENGTH",
  nameFormat: "NAME_FORMAT",
  phoneRequired: "PHONE_REQUIRED",
  phoneLength: "PHONE_LENGTH",
  phoneFormat: "PHONE_FORMAT",
  phoneRepeated: "PHONE_REPEATED",
} as const;

export type AppointmentFieldErrorCode =
  (typeof APPOINTMENT_FIELD_ERROR_CODES)[keyof typeof APPOINTMENT_FIELD_ERROR_CODES];

export interface AppointmentFieldErrors {
  readonly name?: AppointmentFieldErrorCode;
  readonly phone?: AppointmentFieldErrorCode;
}

const CONTROL_OR_FORMAT_CHARACTER_PATTERN = /[\p{Cc}\p{Cf}]/u;
const URL_OR_EMAIL_PATTERN = /(?:https?:\/\/|www\.|\S+@\S+)/iu;
const ALLOWED_NAME_PATTERN = /^(?:\p{L}\p{M}*)+(?:[ '\-’ʼ](?:\p{L}\p{M}*)+)*$/u;
const PHONE_INPUT_PATTERN = /^[+\d\s()-]+$/u;
const E164_PATTERN = /^\+[1-9]\d{7,14}$/;
const REPEATED_PHONE_PATTERN = /^(\d)\1+$/;
const REPEATED_PHONE_SUFFIX_PATTERN = /(\d)\1{6,}$/;
const MAX_RAW_PHONE_CHARACTERS = 40;

export function normalizeAppointmentName(value: string): string {
  return value.normalize("NFC").trim().replace(/\s+/gu, " ");
}

type PhoneNormalizationResult =
  | { readonly success: true; readonly value: string }
  | { readonly success: false; readonly code: AppointmentFieldErrorCode };

export function normalizeAppointmentPhone(
  value: string,
): PhoneNormalizationResult {
  const normalizedInput = value.normalize("NFKC").trim();

  if (normalizedInput.length === 0) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneRequired,
    };
  }

  if (
    [...normalizedInput].length > MAX_RAW_PHONE_CHARACTERS ||
    CONTROL_OR_FORMAT_CHARACTER_PATTERN.test(normalizedInput)
  ) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneFormat,
    };
  }

  if (!PHONE_INPUT_PATTERN.test(normalizedInput)) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneFormat,
    };
  }

  const compact = normalizedInput.replace(/[\s()-]/gu, "");
  let canonical: string;

  if (/^0\d{9}$/.test(compact)) {
    canonical = `+38${compact}`;
  } else if (/^380\d{9}$/.test(compact)) {
    canonical = `+${compact}`;
  } else if (/^00\d+$/.test(compact)) {
    canonical = `+${compact.slice(2)}`;
  } else if (/^\+\d+$/.test(compact)) {
    canonical = compact;
  } else {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneFormat,
    };
  }

  const digits = canonical.slice(1);

  if (digits.length < 8 || digits.length > 15) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneLength,
    };
  }

  if (canonical.startsWith("+380") && !/^\+380\d{9}$/.test(canonical)) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneLength,
    };
  }

  if (!E164_PATTERN.test(canonical)) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneFormat,
    };
  }

  if (
    REPEATED_PHONE_PATTERN.test(digits) ||
    REPEATED_PHONE_SUFFIX_PATTERN.test(digits)
  ) {
    return {
      success: false,
      code: APPOINTMENT_FIELD_ERROR_CODES.phoneRepeated,
    };
  }

  return { success: true, value: canonical };
}

export function validateAppointmentName(
  value: string,
): AppointmentFieldErrorCode | undefined {
  if (
    CONTROL_OR_FORMAT_CHARACTER_PATTERN.test(value) ||
    URL_OR_EMAIL_PATTERN.test(value)
  )
    return "NAME_FORMAT";
  const name = normalizeAppointmentName(value);
  if (!name) return "NAME_REQUIRED";
  if ([...name].length < 2 || [...name].length > 80) return "NAME_LENGTH";
  if (
    !ALLOWED_NAME_PATTERN.test(name) ||
    (name.match(/\p{L}/gu)?.length ?? 0) < 2
  )
    return "NAME_FORMAT";
}

export const appointmentServices = [
  "initial",
  "pediatric",
  "diagnostics",
  "optical-selection",
  "procedures",
  "laboratory",
  "surgical",
  "programs",
  "optics",
] as const;
export const dayParts = ["any", "morning", "afternoon"] as const;
