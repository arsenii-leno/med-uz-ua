# Оновлення сайту клініки

Початкова версія для порівняння — `0c2e15df7d714955bf9651f0eab2935c21ce621c`. Зміни стосуються застосунку Astro 5, компонентів, стилів та обробника заявок. Параметри Cloudflare, розгортання та DNS залишилися без змін.

## Було → Стало

| Ділянка | Зміна |
| --- | --- |
| Головна | Замість слайдера перед заголовком одразу видно H1, запис і вартість огляду. Крупний план ока взято з наявного фото клініки. Розміри WebP добираються за шириною пристрою. |
| Стилі | Єдина палітра, локальні Manrope та Source Serif 4 з кирилицею й розширеною латинкою. Векторний знак із текстовим підписом. Спеціалізації видно незалежно від прокрутки та JavaScript. |
| Запис | У шапці завжди доступне посилання на форму. На сторінці з формою воно відкриває її на місці. Інші сторінки ведуть на головну поточною мовою. Пацієнт вибирає послугу та час доби. Успішна відповідь підтверджує отримання запиту. Час візиту узгоджує клініка. |
| Прайс | Збережено 36 позицій і всі суми з переліку від 11.11.2025. Комплексний первинний огляд за 800 UAH виділено окремо. Є пошук, п’ять категорій і скидання фільтрів. |
| Оптика | Каталог містить 51 позицію. У браузері зберігаються тільки ідентифікатори обраних моделей. На сервері кожен код звіряється з активним каталогом. Після відмови список залишається. Наявність і примірку погоджують телефоном. |
| Довіра та візит | Портрет лікарки має окремий компонент. Відкриті сертифікати можна гортати клавішами зі стрілками та закрити Escape. Додано чотири кроки від АТБ, збільшення фото й посилання на побудову маршруту. |
| Мови та пошук | Збережено UK, SK, EN і HU, канонічні адреси та мовні альтернативи. Блог має лише українські оригінали. Для сторінок без перекладу перемикач веде на доступну сторінку вибраною мовою. Назви й описи всіх 51 товарів перекладено для SK, EN та HU. Українські оригінали, ціни та ідентифікатори залишаються в колекції Astro. |

## Важливі особливості вихідного коду

У репозиторії вже були окрема сторінка оформлення, платіжні обробники й промарковані як перевірені ціни оптики. Старі серверні маршрути залишено для сумісності. У каталозі основна дія тепер надсилає запит на підбір. Юридичні тексти та реквізити збережено.

Один компонент форми обслуговує медичний запис і список оптики. Вони використовують той самий маршрут `POST /api/appointments` і чинні канали доставки. Поля `service` та `time` мають обмежені переліки значень. Для `service = optics` обов’язковий непорожній масив `products` без повторів. Ім’я і телефон перевіряються і в браузері, і на сервері. Позитивна відповідь потребує успіху хоча б одного налаштованого каналу.

У вбудованих даних для пошуковиків були години роботи, які не збігалися з інформацією на сторінці контактів. До підтвердження розкладу сайт повідомляє про прийом за записом. Другий телефон позначено як додатковий без прив’язки до конкретного відділу.

## Перевірка

За наявності встановлених залежностей, Node.js 22.18+ чи 24 та pnpm можна запустити такі команди з кореня проєкту.

```sh
pnpm typecheck
pnpm build
node --test scripts/test-requests.mjs scripts/test-built-catalog.mjs
```

- Типи й збірку перевірено засобами Astro. Пройшли всі дев’ять тестів API та каталогу, зокрема перевірка товарів через зібраний обробник і перевірка назв та описів кожної позиції в трьох перекладах.
- Перевірено 281 HTML-документ, 519 унікальних внутрішніх адрес і ресурсів, 1 730 переходів до фрагментів і 228 зображень. Перевірка охоплює H1, main, метадані, атрибути ARIA, мовні альтернативи, посилання та зображення.
- Chromium перевірено на 320, 375, 768 і 1440 px. У 1 124 комбінаціях сторінки та ширини не виявлено горизонтального переповнення, накладань перевірених блоків, розтягування фото чи помилок консолі. CLS дорівнював нулю у цьому локальному прогоні з окремим завантаженням кожної сторінки. Польові показники залежать від пристрою й мережі.
- 104 перевірки сценаріїв чотирма мовами пройшли успішно. Додатково перевірено клавіатуру, фокус і натискання. На 13 типових сторінках українською за ширини 375 px axe-core не виявив порушень за перевіреними правилами WCAG 2.0 та 2.1 рівнів A й AA. Така перевірка не є сертифікацією доступності.
- Тести ізольовані від реальних пацієнтів, аналітики й каналів клініки. Перед випуском слід перевірити доставку з чинними налаштуваннями клініки в погодженому тестовому середовищі. Зовнішні сайти з обмеженим доступом і маршрути поширення в соціальних мережах не мають повної автоматизованої перевірки.

## Потребує підтвердження власника

- Дні та години прийому, функція додаткового номера +380 50 67 36 444 та корпоративна адреса електронної пошти.
- Для кожного документа 01–10 потрібні офіційна назва, організація, що видала документ, і рік. Порядок відповідає чинній галереї.
- Оригінальний вектор логотипа, якісні вихідні фото лікарки, фасаду й входу біля АТБ, за наявності також чіткіші скани сертифікатів.
- Перед публікацією варто звірити актуальність прайсу, оцінки й кількості відгуків та приймання нових полів у CRM. Для каталогу рекомендована фахова вичитка перекладів назв і описів.

## Файли

### Створено (22)

- `docs/clinic-redesign.md`
- `public/fonts/manrope-OFL.txt`
- `public/fonts/manrope-cyrillic-wght-normal.woff2`
- `public/fonts/manrope-latin-ext-wght-normal.woff2`
- `public/fonts/manrope-latin-wght-normal.woff2`
- `public/fonts/source-serif-4-OFL.txt`
- `public/fonts/source-serif-4-cyrillic-standard-normal.woff2`
- `public/fonts/source-serif-4-latin-ext-standard-normal.woff2`
- `public/fonts/source-serif-4-latin-standard-normal.woff2`
- `scripts/test-built-catalog.mjs`
- `scripts/test-requests.mjs`
- `src/components/clinic/ClinicHero.astro`
- `src/components/clinic/ContactPhones.astro`
- `src/components/clinic/PhysicianPortrait.astro`
- `src/components/clinic/PriceList.astro`
- `src/components/commerce/SelectionButton.astro`
- `src/components/commerce/SelectionDrawer.astro`
- `src/components/ui/Icon.astro`
- `src/lib/i18n/products.ts`
- `src/lib/leads/form.ts`
- `src/schemas/appointment-fields.ts`
- `src/styles/fonts.css`

### Змінено (39)

- `src/components/clinic/AppointmentForm.astro`
- `src/components/clinic/CertificateGallery.astro`
- `src/components/clinic/ClinicWordmark.astro`
- `src/components/clinic/DoctorLeadCard.astro`
- `src/components/clinic/GoogleMap.astro`
- `src/components/clinic/LanguageSwitcher.astro`
- `src/components/clinic/ReviewsPanel.astro`
- `src/components/clinic/ServiceCard.astro`
- `src/components/clinic/SiteFooter.astro`
- `src/components/clinic/SiteHeader.astro`
- `src/components/clinic/SocialLinks.astro`
- `src/components/clinic/Wayfinding.astro`
- `src/components/commerce/ProductCard.astro`
- `src/components/pages/AboutPage.astro`
- `src/components/pages/AdultServicePage.astro`
- `src/components/pages/ContactsPage.astro`
- `src/components/pages/HomePage.astro`
- `src/components/pages/PediatricServicePage.astro`
- `src/components/pages/ProductDetailPage.astro`
- `src/components/pages/ProgramsPage.astro`
- `src/components/pages/ServicesPage.astro`
- `src/components/pages/ShopPage.astro`
- `src/components/pages/SurgicalServicePage.astro`
- `src/data/medical-prices.ts`
- `src/layouts/BaseLayout.astro`
- `src/lib/analytics/index.ts`
- `src/lib/clinic.ts`
- `src/lib/commerce/cart-catalog.ts`
- `src/lib/i18n/dictionaries/en.ts`
- `src/lib/i18n/dictionaries/hu.ts`
- `src/lib/i18n/dictionaries/sk.ts`
- `src/lib/i18n/dictionaries/uk.ts`
- `src/lib/leads/dispatcher.ts`
- `src/pages/404.astro`
- `src/pages/api/appointments.ts`
- `src/pages/blog/index.astro`
- `src/pages/checkout.astro`
- `src/schemas/appointment.ts`
- `src/styles/global.css`

### Вилучено застарілі компоненти (4)

- `src/components/clinic/HeroSlider.astro`
- `src/components/clinic/MobileActionBar.astro`
- `src/components/commerce/CartDrawer.astro`
- `src/components/ui/InteractionController.astro`
