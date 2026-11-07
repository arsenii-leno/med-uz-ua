# Як додати статтю

Статті — це Markdown-файли в `src/content/articles/<категорія>/<slug>.md`.
Файли, що починаються з `_`, не публікуються (цей посібник, відкладені чернетки).
Схема й перевірки: `src/schemas/article.ts`; збірка падає з поясненням, якщо щось не так.

## Формула статті

Симптом / тривога пацієнта → безболісна діагностика → міст до послуги й запис.

1. `summary` відповідає на пошуковий запит у 2–3 реченнях — без вступів.
2. Тіло статті: 3–4 розділи `##` (H1 сторінка рендерить сама). 220–320 слів.
3. Симптоми, «червоні прапорці», методи обстеження, FAQ і джерела — у frontmatter;
   шаблон рендерить їх як окремі блоки та як Schema.org.
4. Внутрішні посилання — `[текст](/blog/<slug>/)`; неіснуючий slug ламає збірку.

## Правила, які перевіряє збірка

- **Жодних цін у тексті.** Лише `target_price_id` і коди методів
  (`src/data/diagnostic-methods.ts`). Суми підставляються з
  `src/data/medical-prices.ts` під час кожної збірки.
- `service_url` має відповідати `service_id` (`src/lib/blog/taxonomy.ts`).
- Джерела — лише HTTPS-сторінки з дозволених доменів (`TRUSTED_SOURCE_HOSTS`).
  Перевірка доступності посилань: `pnpm check:sources` (потрібен інтернет).
- Обкладинка — лише файл із бібліотеки `src/assets/articles/`, описаний у
  `src/lib/blog/images.ts`; `alt` українською, із назвою клініки та «Ужгород».
- `related_articles` — наявні slug, не сама стаття.

## Медична перевірка (обов’язково перед індексацією)

Нові статті мають `medical_review: { status: pending }`. Такі сторінки
збираються й доступні за посиланням, але мають `noindex` і не потрапляють у
`sitemap-blog.xml`. Після того як лікар прочитав і погодив текст:

```yaml
medical_review:
  status: approved
  reviewer:
    name: "Мирослава Леньо"
    role: "Лікар-офтальмолог, засновниця клініки"
    url: "https://med.uz.ua/about/"
  reviewed_at: 2026-11-20
```

Сторінка стає індексованою, отримує позначку «Медично перевірено» та
`reviewedBy` / `lastReviewed` у Schema.org. Змістовні правки — оновіть
`updated_at` і повторіть перевірку.

## Мінімальний шаблон frontmatter

```yaml
---
id: 32                      # унікальний номер
slug: latynytsia-cherez-defis
title: "…"
h1: "…"
seo_title: "…"              # 25–70 символів
meta_description: "…"       # 90–170 символів
summary: "…"                # 140–480 символів, відповідь на запит
primary_query: "…"
secondary_queries: ["…", "…"]
category: adult             # pediatric | adult | programs | surgical | optics
service_id: adult
service_label: "Первинна консультація офтальмолога"
service_url: /services/adult/
target_price_id: 3
author: { name: "Мирослава Леньо", role: "Лікар-офтальмолог, засновниця клініки", url: "https://med.uz.ua/about/" }
medical_review: { status: pending }
published_at: 2026-11-07
condition: { name: "…", alternate_names: ["…"] }   # необов’язково
symptoms: ["…", "…", "…"]
red_flags: ["…", "…"]
diagnostic_methods:
  - { code: visometry, description: "…" }
faq:
  - { question: "…", answer: "…" }
  - { question: "…", answer: "…" }
sources:
  - { title: "NHS: …", url: "https://www.nhs.uk/…" }
  - { title: "AAO: …", url: "https://www.aao.org/…" }
image:
  src: ../../../assets/articles/clinic-trial-frame-fitting.jpg
  alt: "… в Європейській офтальмологічній клініці в Ужгороді"
related_articles: [slug-1, slug-2]
---
```
