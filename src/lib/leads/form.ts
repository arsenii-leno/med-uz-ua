import {
  trackAppointmentError,
  trackAppointmentFormSuccess,
} from "../analytics";
import {
  normalizeAppointmentPhone,
  validateAppointmentName,
  type AppointmentFieldErrors,
} from "../../schemas/appointment-fields";

function attribution() {
  const data: Record<string, string> = {};
  try {
    for (const key of [
      "gclid",
      "gbraid",
      "wbraid",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ]) {
      const value = sessionStorage.getItem("med_" + key);
      if (value)
        data[key.replace(/_(.)/, (_, c: string) => c.toUpperCase())] =
          value.slice(0, key.startsWith("utm") ? 128 : 256);
    }
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
  return data;
}

function bind(form: HTMLFormElement) {
  const data = form.dataset;
  const messages = JSON.parse(data.fieldErrors!) as Record<string, string>;
  const status = form.querySelector<HTMLElement>("[data-form-status]")!;
  const send = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const name = form.querySelector<HTMLInputElement>('[name="name"]')!;
  const phone = form.querySelector<HTMLInputElement>('[name="phone"]')!;
  const views = { name, phone };
  const started = performance.now();
  const show = (state: string, message: string) => {
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = message;
  };
  function errors(fields: AppointmentFieldErrors) {
    let focus: HTMLInputElement | undefined;
    for (const key of ["name", "phone"] as const) {
      const error = form.querySelector<HTMLElement>(
        `[data-field-error="${key}"]`,
      )!;
      const code = fields[key];
      views[key].setAttribute("aria-invalid", String(!!code));
      error.hidden = !code;
      error.textContent = code ? messages[code] || data.invalid! : "";
      if (code) focus ??= views[key];
    }
    if (focus) {
      show("error", data.invalid!);
      focus.focus();
      trackAppointmentError("invalid_input");
    }
    return !!focus;
  }
  form.addEventListener("input", (event) => {
    if (
      event.target instanceof HTMLInputElement &&
      event.target.matches("[aria-invalid]")
    ) {
      event.target.setAttribute("aria-invalid", "false");
      form.querySelector<HTMLElement>(
        `[data-field-error="${event.target.name}"]`,
      )!.hidden = true;
    }
    if (!send.disabled) status.hidden = true;
  });
  phone.addEventListener("blur", () => {
    const result = normalizeAppointmentPhone(phone.value);
    if (result.success)
      phone.value = result.value.replace(
        /^(\+380)(\d{2})(\d{3})(\d{2})(\d{2})$/,
        "$1 $2 $3 $4 $5",
      );
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    const normalized = normalizeAppointmentPhone(phone.value);
    if (
      errors({
        name: validateAppointmentName(name.value),
        phone: normalized.success ? undefined : normalized.code,
      })
    )
      return;
    const values = Object.fromEntries(new FormData(form));
    const products = values.products?.toString().split(",").filter(Boolean);
    if (values.service === "optics" && !products?.length) {
      show("error", data.invalid!);
      return;
    }
    if (form.hasAttribute("data-preview")) {
      show("preview", data.previewMessage!);
      return;
    }
    send.disabled = true;
    form.setAttribute("aria-busy", "true");
    show("pending", data.pending!);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          ...values,
          products,
          ...attribution(),
          pagePath: location.pathname.slice(0, 256),
          elapsedMs: Math.round(performance.now() - started),
        }),
        signal: AbortSignal.timeout(20000),
      });
      const body = await response.json();
      if (response.status === 400 && errors(body?.fieldErrors ?? {})) return;
      if (response.status !== 200 || body?.ok !== true)
        throw new Error("Delivery unconfirmed");
      form.reset();
      show("success", data.success!);
      if (products)
        form.dispatchEvent(
          new CustomEvent("selection-sent", { detail: products }),
        );
      else
        trackAppointmentFormSuccess({
          selectedService: data.serviceType,
          contentId: data.contentId,
        });
    } catch {
      show("error", data.error!);
      trackAppointmentError("request_failed");
    } finally {
      send.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });
}
document.querySelectorAll<HTMLFormElement>("form[data-lead]").forEach(bind);
