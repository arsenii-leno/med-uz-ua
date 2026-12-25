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
  const services = {
    initial: "Комплексний первинний огляд",
    pediatric: "Дитяча офтальмологія",
    diagnostics: "Діагностика",
    "optical-selection": "Підбір оптики",
    procedures: "Процедури",
    laboratory: "Лабораторія",
    surgical: "Хірургічний супровід",
    programs: "Програми",
    optics: "Підбір оптики та примірка",
  };
  const times = { any: "Будь-коли", morning: "Ранок", afternoon: "День" };
  const safeName = escapeHtml(appointment.name);
  const safePhone = escapeHtml(appointment.phone);
  const duration =
    appointment.elapsedMs !== undefined
      ? `${(appointment.elapsedMs / 1000).toFixed(1)} с`
      : "—";

  const sourceLines: string[] = [];
  if (appointment.gclid) {
    sourceLines.push(`🎯 <b>Джерело:</b> Google Ads (GCLID)`);
    sourceLines.push(
      `🔗 <b>GCLID:</b> <code>${escapeHtml(appointment.gclid.slice(0, 40))}...` +
        `</code>`,
    );
  } else if (appointment.gbraid) {
    sourceLines.push(`🎯 <b>Джерело:</b> Google Ads (iOS / GBRAID)`);
    sourceLines.push(
      `🔗 <b>GBRAID:</b> <code>${escapeHtml(appointment.gbraid.slice(0, 40))}...` +
        `</code>`,
    );
  } else if (appointment.wbraid) {
    sourceLines.push(`🎯 <b>Джерело:</b> Google Ads (Web / WBRAID)`);
    sourceLines.push(
      `🔗 <b>WBRAID:</b> <code>${escapeHtml(appointment.wbraid.slice(0, 40))}...` +
        `</code>`,
    );
  } else if (appointment.utmSource) {
    const med = appointment.utmMedium
      ? ` / ${escapeHtml(appointment.utmMedium)}`
      : "";
    sourceLines.push(
      `🎯 <b>Джерело:</b> ${escapeHtml(appointment.utmSource)}${med}`,
    );
    if (appointment.utmCampaign) {
      sourceLines.push(
        `📢 <b>Кампанія:</b> ${escapeHtml(appointment.utmCampaign)}`,
      );
    }
  } else {
    sourceLines.push(`🌐 <b>Джерело:</b> Прямий перехід / Органіка`);
  }

  if (appointment.pagePath) {
    sourceLines.push(`📄 <b>Сторінка:</b> ${escapeHtml(appointment.pagePath)}`);
  }

  return [
    appointment.products
      ? "<b>Запит на підбір оптики (med.uz.ua)</b>"
      : "<b>Запит на прийом (med.uz.ua)</b>",
    `Послуга: ${services[appointment.service]}`,
    `Час: ${times[appointment.time]}`,
    ...(appointment.products
      ? [`Моделі: ${appointment.products.map(escapeHtml).join(", ")}`]
      : []),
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

    let delivered = false;

    // 1. Пряма відправка в Telegram
    if (botToken && chatId) {
      try {
        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const response = await fetcher(telegramUrl, {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: formatTelegramMessage(appointment),
            parse_mode: "HTML",
          }),
          signal: AbortSignal.timeout(8_000),
        });

        if (
          response.ok &&
          ((await response.json()) as { ok?: boolean }).ok === true
        )
          delivered = true;
      } catch {
        // A Telegram timeout must still allow delivery through the configured CRM.
      }
    }

    // 2. Резервна відправка в Lead CRM API (якщо налаштовано)
    if (leadApiUrl && leadApiToken) {
      try {
        const response = await fetcher(leadApiUrl, {
          method: "POST",
          headers: {
            accept: "application/json",
            authorization: `Bearer ${leadApiToken}`,
            "content-type": "application/json",
          },
          body: JSON.stringify(appointment),
          signal: AbortSignal.timeout(8_000),
        });
        if (response.ok) {
          // Some lead APIs signal rejection in a successful HTTP response.
          const isJson = response.headers
            .get("content-type")
            ?.includes("application/json");
          const body =
            isJson && response.status !== 204
              ? ((await response.json()) as {
                  ok?: boolean;
                  success?: boolean;
                } | null)
              : null;
          if (body?.ok !== false && body?.success !== false) delivered = true;
        }
      } catch {
        // ігноруємо помилку, якщо Telegram уже доставив
      }
    }

    if (!delivered) {
      throw new Error("LEAD_DISPATCH_FAILED");
    }
  };
}
