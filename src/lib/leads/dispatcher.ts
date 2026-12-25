import type { AppointmentInput } from "../../schemas/appointment";

type Fetcher = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>;

export interface LeadDispatchEnvironment {
  readonly TELEGRAM_BOT_TOKEN?: string;
  readonly TELEGRAM_CHAT_ID?: string;
  readonly LEAD_API_URL?: string;
  readonly LEAD_API_TOKEN?: string;
}

export type AppointmentDispatcher = (
  appointment: AppointmentInput,
) => Promise<void>;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatTelegramMessage(appointment: AppointmentInput): string {
  const safeName = escapeHtml(appointment.name);
  const safePhone = escapeHtml(appointment.phone);
  const duration =
    appointment.elapsedMs !== undefined
      ? `${(appointment.elapsedMs / 1000).toFixed(1)} с`
      : "—";

  const sourceLines: string[] = [];
  if (appointment.gclid) {
    sourceLines.push(`🎯 <b>Джерело:</b> Google Ads (GCLID)`);
    sourceLines.push(`🔗 <b>GCLID:</b> <code>${escapeHtml(appointment.gclid.slice(0, 40))}...` + `</code>`);
  } else if (appointment.gbraid) {
    sourceLines.push(`🎯 <b>Джерело:</b> Google Ads (iOS / GBRAID)`);
    sourceLines.push(`🔗 <b>GBRAID:</b> <code>${escapeHtml(appointment.gbraid.slice(0, 40))}...` + `</code>`);
  } else if (appointment.wbraid) {
    sourceLines.push(`🎯 <b>Джерело:</b> Google Ads (Web / WBRAID)`);
    sourceLines.push(`🔗 <b>WBRAID:</b> <code>${escapeHtml(appointment.wbraid.slice(0, 40))}...` + `</code>`);
  } else if (appointment.utmSource) {
    const med = appointment.utmMedium ? ` / ${escapeHtml(appointment.utmMedium)}` : "";
    sourceLines.push(`🎯 <b>Джерело:</b> ${escapeHtml(appointment.utmSource)}${med}`);
    if (appointment.utmCampaign) {
      sourceLines.push(`📢 <b>Кампанія:</b> ${escapeHtml(appointment.utmCampaign)}`);
    }
  } else {
    sourceLines.push(`🌐 <b>Джерело:</b> Прямий перехід / Органіка`);
  }

  if (appointment.pagePath) {
    sourceLines.push(`📄 <b>Сторінка:</b> ${escapeHtml(appointment.pagePath)}`);
  }

  return [
    `🏥 <b>Новий запис на прийом (med.uz.ua)</b>`,
    ``,
    `👤 <b>Пацієнт:</b> ${safeName}`,
    `📞 <b>Телефон:</b> <code>${safePhone}</code>`,
    ...sourceLines,
    `⏱ <b>Час заповнення:</b> ${duration}`,
    `📅 <b>Дата:</b> ${new Date().toLocaleString("uk-UA", { timeZone: "Europe/Kyiv" })}`,
  ].join("\n");
}

export function createLeadDispatcher(
  environment: LeadDispatchEnvironment,
  fetcher: Fetcher = fetch,
): AppointmentDispatcher {
  return async (appointment) => {
    const botToken = environment.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = environment.TELEGRAM_CHAT_ID?.trim();
    const leadApiUrl = environment.LEAD_API_URL?.trim();
    const leadApiToken = environment.LEAD_API_TOKEN?.trim();

    const deliveries: Promise<Response>[] = [];
    // Some adapters throw synchronously. Each channel must still get its
    // own attempt, with a single timeout window for the patient's request.
    const send = async (url: string, options: RequestInit) =>
      fetcher(url, { ...options, signal: AbortSignal.timeout(8_000) });

    // 1. Пряма відправка в Telegram
    if (botToken && chatId) {
      const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
      deliveries.push(send(telegramUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatTelegramMessage(appointment),
          parse_mode: "HTML",
        }),
      }));
    }

    // 2. Резервна відправка в Lead CRM API (якщо налаштовано)
    if (leadApiUrl && leadApiToken) {
      deliveries.push(send(leadApiUrl, {
        method: "POST",
        headers: {
          accept: "application/json",
          authorization: `Bearer ${leadApiToken}`,
          "content-type": "application/json",
        },
        body: JSON.stringify(appointment),
      }));
    }

    const results = await Promise.allSettled(deliveries);
    if (!results.some((result) => result.status === "fulfilled" && result.value.ok)) {
      throw new Error("LEAD_DISPATCH_FAILED");
    }
  };
}
