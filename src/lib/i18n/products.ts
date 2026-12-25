import type { ProductSummary } from "../cms";
import type { Locale } from "./index";

type ProductText = Pick<ProductSummary, "title" | "description">;

// Ukrainian text, identifiers, images, stock and prices remain in the Astro collection.
// Only the translated fields are resolved at render time. Never send the dictionary to the browser.
const translations: Record<
  string,
  Record<Exclude<Locale, "uk">, ProductText>
> = {
  "care-ao-sept-plus-6": {
    en: {
      title: "AOSEPT PLUS peroxide system, 360 ml",
      description: "Peroxide deep-cleaning system with a catalase neutraliser.",
    },
    sk: {
      title: "Peroxidový systém AOSEPT PLUS 360 ml",
      description:
        "Peroxidový systém na hĺbkové čistenie s neutralizáciou pomocou katalázy.",
    },
    hu: {
      title: "AOSEPT PLUS peroxidos rendszer, 360 ml",
      description: "Peroxidos mélytisztító rendszer katalázos semlegesítővel.",
    },
  },
  "care-avizor-unica-8": {
    en: {
      title: "Avizor Unica Sensitive solution, 350 ml",
      description:
        "Multi-purpose solution with hyaluronic acid for sensitive eyes.",
    },
    sk: {
      title: "Roztok Avizor Unica Sensitive 350 ml",
      description:
        "Viacúčelový roztok s kyselinou hyalurónovou pre citlivé oči.",
    },
    hu: {
      title: "Avizor Unica Sensitive ápolófolyadék, 350 ml",
      description: "Hialuronsavas, többfunkciós ápolófolyadék érzékeny szemre.",
    },
  },
  "care-biotrue-solution-1": {
    en: {
      title: "Biotrue multi-purpose solution, 300 ml",
      description:
        "A solution with hyaluronan, a natural moisturiser, and a pH that matches human tears.",
    },
    sk: {
      title: "Univerzálny roztok Biotrue 300 ml",
      description:
        "Roztok s prírodnou zvlhčujúcou látkou hyaluronánom a pH zodpovedajúcim ľudským slzám.",
    },
    hu: {
      title: "Biotrue többfunkciós ápolófolyadék, 300 ml",
      description:
        "Természetes nedvesítőanyagot, hialuronánt tartalmazó folyadék, amelynek pH-ja megegyezik a könnyével.",
    },
  },
  "care-blink-contacts-7": {
    en: {
      title: "Blink Contacts drops, 10 ml",
      description: "Lubricating drops designed for contact lens wearers.",
    },
    sk: {
      title: "Kvapky Blink Contacts 10 ml",
      description: "Zvlhčujúce kvapky pre používateľov kontaktných šošoviek.",
    },
    hu: {
      title: "Blink Contacts szemcsepp, 10 ml",
      description:
        "Hidratáló szemcsepp kifejezetten kontaktlencsét viselőknek.",
    },
  },
  "care-hilens-optical-10": {
    en: {
      title: "Hilens Optical Care solution, 360 ml",
      description:
        "Professional solution for deep cleaning and storing contact lenses.",
    },
    sk: {
      title: "Roztok Hilens Optical Care 360 ml",
      description:
        "Profesionálny roztok na hĺbkové čistenie a uchovávanie kontaktných šošoviek.",
    },
    hu: {
      title: "Hilens Optical Care ápolófolyadék, 360 ml",
      description:
        "Professzionális folyadék a kontaktlencsék mélytisztításához és tárolásához.",
    },
  },
  "care-hylo-comod-4": {
    en: {
      title: "HYLO-COMOD eye drops, 10 ml",
      description:
        "Preservative-free eye drops with pure hyaluronic acid in a COMOD bottle.",
    },
    sk: {
      title: "Očné kvapky HYLO-COMOD 10 ml",
      description:
        "Očné kvapky bez konzervačných látok s čistou kyselinou hyalurónovou vo fľaštičke COMOD.",
    },
    hu: {
      title: "HYLO-COMOD szemcsepp, 10 ml",
      description:
        "Tartósítószer-mentes szemcsepp tiszta hialuronsavval, COMOD adagolóban.",
    },
  },
  "care-hylo-dual-9": {
    en: {
      title: "HYLO DUAL drops, 10 ml",
      description:
        "Preservative-free drops with hyaluronic acid and ectoin for allergy symptoms.",
    },
    sk: {
      title: "Kvapky HYLO DUAL 10 ml",
      description:
        "Kvapky bez konzervačných látok s kyselinou hyalurónovou a ektoínom na príznaky alergie.",
    },
    hu: {
      title: "HYLO DUAL szemcsepp, 10 ml",
      description:
        "Tartósítószer-mentes szemcsepp hialuronsavval és ektoinnal allergiás panaszokra.",
    },
  },
  "care-lens-case-12": {
    en: {
      title: "Lens case with mirror",
      description: "Compact lens storage case with a built-in mirror.",
    },
    sk: {
      title: "Puzdro na šošovky so zrkadlom",
      description: "Kompaktné puzdro na šošovky so zabudovaným zrkadlom.",
    },
    hu: {
      title: "Kontaktlencsetok tükörrel",
      description: "Kis méretű kontaktlencsetok beépített tükörrel.",
    },
  },
  "care-opti-free-puremoist-2": {
    en: {
      title: "Opti-Free PureMoist multi-purpose solution, 360 ml",
      description:
        "HydraGlyde technology helps keep the lens surface moist for up to 16 hours.",
    },
    sk: {
      title: "Viacúčelový roztok Opti-Free PureMoist 360 ml",
      description:
        "Matrica HydraGlyde pomáha udržať povrch šošovky zvlhčený až 16 hodín.",
    },
    hu: {
      title: "Opti-Free PureMoist többfunkciós ápolófolyadék, 360 ml",
      description:
        "A HydraGlyde mátrix akár 16 órán át segít nedvesen tartani a lencse felületét.",
    },
  },
  "care-renu-multiplus-5": {
    en: {
      title: "ReNu MultiPlus solution, 360 ml",
      description:
        "Classic multi-purpose solution for cleaning, disinfecting and storing lenses.",
    },
    sk: {
      title: "Roztok ReNu MultiPlus 360 ml",
      description:
        "Klasický viacúčelový roztok na čistenie, dezinfekciu a uchovávanie šošoviek.",
    },
    hu: {
      title: "ReNu MultiPlus ápolófolyadék, 360 ml",
      description:
        "Klasszikus, többfunkciós folyadék tisztításhoz, fertőtlenítéshez és tároláshoz.",
    },
  },
  "care-systane-balance-11": {
    en: {
      title: "Systane Balance drops, 10 ml",
      description:
        "Lipid-based drops to help restore the tear film when tears evaporate.",
    },
    sk: {
      title: "Kvapky Systane Balance 10 ml",
      description:
        "Lipidové kvapky na obnovu slzného filmu pri odparovaní sĺz.",
    },
    hu: {
      title: "Systane Balance szemcsepp, 10 ml",
      description:
        "Lipidtartalmú szemcsepp a könnyfilm helyreállítására fokozott párolgás esetén.",
    },
  },
  "care-systane-ultra-drops-3": {
    en: {
      title: "Systane Ultra lubricating drops, 10 ml",
      description:
        "Lubricating drops for relief from dryness and irritation during lens wear.",
    },
    sk: {
      title: "Zvlhčujúce kvapky Systane Ultra 10 ml",
      description:
        "Zvlhčujúce kvapky na zmiernenie suchosti a podráždenia pri nosení šošoviek.",
    },
    hu: {
      title: "Systane Ultra hidratáló szemcsepp, 10 ml",
      description:
        "Hidratáló szemcsepp a lencseviseléssel járó szárazság és irritáció enyhítésére.",
    },
  },
  "care-tweezers-13": {
    en: {
      title: "Silicone contact lens tweezers",
      description:
        "Soft silicone tweezers for inserting and removing contact lenses.",
    },
    sk: {
      title: "Silikónová pinzeta na kontaktné šošovky",
      description:
        "Mäkká silikónová pinzeta na nasadzovanie a vyberanie šošoviek.",
    },
    hu: {
      title: "Szilikon kontaktlencse-csipesz",
      description:
        "Puha szilikoncsipesz a kontaktlencsék behelyezéséhez és kivételéhez.",
    },
  },
  "frame-alvaro-sport-10": {
    en: {
      title: "Alvaro Sport Flex frame",
      description:
        "Lightweight, flexible plastic frame for an active lifestyle.",
    },
    sk: {
      title: "Okuliarový rám Alvaro Sport Flex",
      description: "Ľahký rám z pružného plastu pre aktívny životný štýl.",
    },
    hu: {
      title: "Alvaro Sport Flex szemüvegkeret",
      description: "Könnyű, rugalmas műanyag keret aktív életmódhoz.",
    },
  },
  "frame-dacchi-square-7": {
    en: {
      title: "Dacchi Classic Square frame",
      description:
        "Durable rectangular plastic frame for office work and reading.",
    },
    sk: {
      title: "Okuliarový rám Dacchi Classic Square",
      description:
        "Odolný obdĺžnikový plastový rám na prácu v kancelárii a čítanie.",
    },
    hu: {
      title: "Dacchi Classic Square szemüvegkeret",
      description:
        "Tartós, téglalap alakú műanyag keret irodai munkához és olvasáshoz.",
    },
  },
  "frame-maxima-acetate-15": {
    en: {
      title: "Maxima Acetate frame",
      description: "Stylish plastic frame for comfortable everyday wear.",
    },
    sk: {
      title: "Okuliarový rám Maxima Acetate",
      description: "Štýlový plastový rám na pohodlné každodenné nosenie.",
    },
    hu: {
      title: "Maxima Acetate szemüvegkeret",
      description: "Stílusos műanyag keret a kényelmes mindennapi viselethez.",
    },
  },
  "frame-owlet-cateye-12": {
    en: {
      title: "Owlet Cat-Eye frame",
      description: "A refined cat-eye shape in a rich shade.",
    },
    sk: {
      title: "Okuliarový rám Owlet Cat-Eye",
      description: "Elegantný tvar mačacích očí v sýtom odtieni.",
    },
    hu: {
      title: "Owlet Cat-Eye szemüvegkeret",
      description:
        "Finom vonalú, macskaszem formájú keret mély színárnyalatban.",
    },
  },
  "frame-owlet-classic-1": {
    en: {
      title: "Owlet Classic Acetate frame",
      description: "Classic women’s frame in lightweight acetate.",
    },
    sk: {
      title: "Okuliarový rám Owlet Classic Acetate",
      description: "Elegantný dámsky rám z ľahkého acetátu v klasickom štýle.",
    },
    hu: {
      title: "Owlet Classic Acetate szemüvegkeret",
      description: "Klasszikus fazonú, könnyű acetát női keret.",
    },
  },
  "frame-polo-club-elegant-2": {
    en: {
      title: "Polo Club Elegant Metal frame",
      description:
        "Slim metal frame with flexible temples and a classic shape.",
    },
    sk: {
      title: "Okuliarový rám Polo Club Elegant Metal",
      description: "Tenký kovový rám klasického tvaru s pružnými stranicami.",
    },
    hu: {
      title: "Polo Club Elegant Metal szemüvegkeret",
      description: "Vékony fémkeret rugalmas szárakkal és klasszikus formával.",
    },
  },
  "frame-polo-club-wayfarer-13": {
    en: {
      title: "Polo Club Wayfarer Style frame",
      description: "Classic shape with sturdy hinges and thick acetate.",
    },
    sk: {
      title: "Okuliarový rám Polo Club Wayfarer Style",
      description: "Klasický tvar s odolnými pántmi a hrubým acetátom.",
    },
    hu: {
      title: "Polo Club Wayfarer Style szemüvegkeret",
      description: "Klasszikus forma vastag acetátból, masszív zsanérokkal.",
    },
  },
  "frame-pro-lightweight-11": {
    en: {
      title: "Pro Lightweight frame",
      description: "Affordable, exceptionally light frame in mixed materials.",
    },
    sk: {
      title: "Okuliarový rám Pro Lightweight",
      description: "Cenovo dostupný a mimoriadne ľahký kombinovaný rám.",
    },
    hu: {
      title: "Pro Lightweight szemüvegkeret",
      description: "Kedvező árú, rendkívül könnyű, kombinált anyagú keret.",
    },
  },
  "frame-seiko-precision-9": {
    en: {
      title: "SEIKO Precision Titanium frame",
      description: "High-strength titanium frame from Japan.",
    },
    sk: {
      title: "Okuliarový rám SEIKO Precision Titanium",
      description: "Vysokopevnostný titánový rám z Japonska.",
    },
    hu: {
      title: "SEIKO Precision Titanium szemüvegkeret",
      description: "Nagy szilárdságú japán titánkeret.",
    },
  },
  "frame-shadow-minimalist-6": {
    en: {
      title: "Shadow Minimalist frame",
      description:
        "Minimalist rimless design that is barely visible on the face.",
    },
    sk: {
      title: "Okuliarový rám Shadow Minimalist",
      description:
        "Minimalistický bezrámový dizajn, ktorý na tvári takmer nevidno.",
    },
    hu: {
      title: "Shadow Minimalist szemüvegkeret",
      description:
        "Letisztult, keret nélküli kialakítás, amely alig látszik az arcon.",
    },
  },
  "frame-twenty-retro-5": {
    en: {
      title: "Twenty Retro Square frame",
      description: "Retro square frame with distinctive lines.",
    },
    sk: {
      title: "Okuliarový rám Twenty Retro Square",
      description: "Štvorcový rám v retro štýle s výraznými líniami.",
    },
    hu: {
      title: "Twenty Retro Square szemüvegkeret",
      description: "Szögletes retro keret markáns vonalakkal.",
    },
  },
  "frame-vido-round-8": {
    en: {
      title: "Vido Vintage Round frame",
      description: "Round vintage frame with delicate metal details.",
    },
    sk: {
      title: "Okuliarový rám Vido Vintage Round",
      description: "Okrúhly rám vo vintage štýle s jemnými kovovými detailmi.",
    },
    hu: {
      title: "Vido Vintage Round szemüvegkeret",
      description: "Kerek, vintage stílusú keret finom fémrészletekkel.",
    },
  },
  "lens-acuvue-moist-7": {
    en: {
      title: "Acuvue Moist (30 lenses)",
      description:
        "Daily disposable hydrogel lenses with Lacreon technology for lasting moisture.",
    },
    sk: {
      title: "Acuvue Moist (30 ks)",
      description:
        "Jednodenné hydrogélové šošovky s technológiou Lacreon na dlhodobé zvlhčenie.",
    },
    hu: {
      title: "Acuvue Moist (30 db)",
      description:
        "Egynapos hidrogél lencsék Lacreon technológiával a tartós nedvességért.",
    },
  },
  "lens-acuvue-oasys-3": {
    en: {
      title: "Acuvue Oasys with Hydraclear Plus (6 lenses)",
      description:
        "Two-week lenses with an extra-smooth surface for extended screen use.",
    },
    sk: {
      title: "Acuvue Oasys with Hydraclear Plus (6 ks)",
      description:
        "Dvojtýždňové šošovky s mimoriadne hladkým povrchom na dlhšiu prácu pri monitore.",
    },
    hu: {
      title: "Acuvue Oasys with Hydraclear Plus (6 db)",
      description:
        "Kéthetes lencsék különösen sima felülettel a hosszas képernyőhasználathoz.",
    },
  },
  "lens-acuvue-vita-15": {
    en: {
      title: "Acuvue Vita (6 lenses)",
      description:
        "Monthly lenses with HydraMax technology for comfort throughout the month.",
    },
    sk: {
      title: "Acuvue Vita (6 ks)",
      description:
        "Mesačné šošovky s technológiou HydraMax pre pohodlie počas celého mesiaca.",
    },
    hu: {
      title: "Acuvue Vita (6 db)",
      description:
        "Havi lencsék HydraMax technológiával az egész hónapon át tartó kényelemért.",
    },
  },
  "lens-air-optix-astigmatism-9": {
    en: {
      title: "Air Optix for Astigmatism (3 lenses)",
      description:
        "Toric lenses with HydraGlyde technology for astigmatism correction.",
    },
    sk: {
      title: "Air Optix for Astigmatism (3 ks)",
      description:
        "Torické šošovky s technológiou HydraGlyde na korekciu astigmatizmu.",
    },
    hu: {
      title: "Air Optix for Astigmatism (3 db)",
      description:
        "Tórikus lencsék HydraGlyde technológiával az asztigmia korrekciójára.",
    },
  },
  "lens-air-optix-night-day-1": {
    en: {
      title: "Air Optix Night & Day Aqua (3 lenses)",
      description:
        "Highly oxygen-permeable lenses for extended wear of up to 30 days.",
    },
    sk: {
      title: "Air Optix Night & Day Aqua (3 ks)",
      description:
        "Šošovky s vysokou priepustnosťou kyslíka na kontinuálne nosenie až 30 dní.",
    },
    hu: {
      title: "Air Optix Night & Day Aqua (3 db)",
      description:
        "Nagy oxigénáteresztő képességű lencsék akár 30 napos folyamatos viseletre.",
    },
  },
  "lens-air-optix-plus-8": {
    en: {
      title: "Air Optix Plus HydraGlyde (3 lenses)",
      description:
        "Monthly lenses with dual HydraGlyde moisturising technology.",
    },
    sk: {
      title: "Air Optix Plus HydraGlyde (3 ks)",
      description:
        "Mesačné šošovky s dvojitou zvlhčujúcou technológiou HydraGlyde.",
    },
    hu: {
      title: "Air Optix Plus HydraGlyde (3 db)",
      description: "Havi lencsék kettős HydraGlyde hidratáló technológiával.",
    },
  },
  "lens-biofinity-2": {
    en: {
      title: "Biofinity CooperVision (6 lenses)",
      description:
        "Monthly silicone hydrogel lenses designed to maintain natural moisture.",
    },
    sk: {
      title: "Biofinity CooperVision (6 ks)",
      description:
        "Mesačné silikón-hydrogélové šošovky na zachovanie prirodzenej vlhkosti očí.",
    },
    hu: {
      title: "Biofinity CooperVision (6 db)",
      description:
        "Havonta cserélendő szilikon-hidrogél lencsék a természetes nedvesség megőrzéséért.",
    },
  },
  "lens-biotrue-oneday-14": {
    en: {
      title: "Biotrue ONEday (30 lenses)",
      description:
        "Daily lenses that mimic natural tears and retain 98% of their moisture.",
    },
    sk: {
      title: "Biotrue ONEday (30 ks)",
      description:
        "Jednodenné šošovky, ktoré napodobňujú prirodzené slzy a zachovávajú si 98 % vlhkosti.",
    },
    hu: {
      title: "Biotrue ONEday (30 db)",
      description:
        "A természetes könnyet utánzó egynapos lencsék, amelyek nedvességtartalmuk 98%-át megőrzik.",
    },
  },
  "lens-clariti-1day-6": {
    en: {
      title: "Clariti 1 Day (30 lenses)",
      description:
        "Comfortable daily silicone hydrogel lenses with UV protection.",
    },
    sk: {
      title: "Clariti 1 Day (30 ks)",
      description:
        "Pohodlné jednodenné silikón-hydrogélové šošovky s ochranou pred UV žiarením.",
    },
    hu: {
      title: "Clariti 1 Day (30 db)",
      description:
        "Kényelmes, egynapos szilikon-hidrogél lencsék UV-védelemmel.",
    },
  },
  "lens-dailies-total-1-4": {
    en: {
      title: "Dailies Total 1 (30 lenses)",
      description:
        "Daily water gradient lenses designed to feel barely noticeable on the eye.",
    },
    sk: {
      title: "Dailies Total 1 (30 ks)",
      description:
        "Jednodenné šošovky s vodným gradientom, ktoré na oku takmer necítiť.",
    },
    hu: {
      title: "Dailies Total 1 (30 db)",
      description:
        "Vízgradiens technológiájú egynapos lencsék, amelyek alig érezhetők a szemen.",
    },
  },
  "lens-menicon-z-11": {
    en: {
      title: "Menicon Z (1 lens)",
      description:
        "Premium rigid gas-permeable lenses for complex vision correction.",
    },
    sk: {
      title: "Menicon Z (1 ks)",
      description:
        "Prémiové tvrdé plynopriepustné šošovky na zložitejšie korekcie zraku.",
    },
    hu: {
      title: "Menicon Z (1 db)",
      description:
        "Prémium merev, gázáteresztő lencsék összetett látáskorrekcióhoz.",
    },
  },
  "lens-purevision-2-10": {
    en: {
      title: "PureVision 2 HD (6 lenses)",
      description:
        "Monthly lenses for clear vision with ComfortMoist technology.",
    },
    sk: {
      title: "PureVision 2 HD (6 ks)",
      description:
        "Mesačné šošovky s technológiou ComfortMoist pre ostré videnie.",
    },
    hu: {
      title: "PureVision 2 HD (6 db)",
      description: "Havi lencsék ComfortMoist technológiával az éles látásért.",
    },
  },
  "lens-rodenstock-cxl-13": {
    en: {
      title: "Rodenstock CXL (6 lenses)",
      description:
        "German lenses with high oxygen permeability and an antibacterial coating.",
    },
    sk: {
      title: "Rodenstock CXL (6 ks)",
      description:
        "Nemecké šošovky s vysokou priepustnosťou kyslíka a antibakteriálnou vrstvou.",
    },
    hu: {
      title: "Rodenstock CXL (6 db)",
      description:
        "Nagy oxigénáteresztő képességű német lencsék antibakteriális bevonattal.",
    },
  },
  "lens-seed-1day-pure-12": {
    en: {
      title: "SEED 1day Pure Moisture (30 lenses)",
      description:
        "Japanese daily lenses with a natural moisturiser and a UV filter.",
    },
    sk: {
      title: "SEED 1day Pure Moisture (30 ks)",
      description:
        "Japonské jednodenné šošovky s prírodnou zvlhčujúcou látkou a UV filtrom.",
    },
    hu: {
      title: "SEED 1day Pure Moisture (30 db)",
      description:
        "Japán egynapos lencsék természetes nedvesítőanyaggal és UV-szűrővel.",
    },
  },
  "lens-ultra-bausch-lomb-5": {
    en: {
      title: "Bausch & Lomb ULTRA (3 lenses)",
      description:
        "Lenses with MoistureSeal technology to retain 95% of their moisture for 16 hours.",
    },
    sk: {
      title: "Bausch & Lomb ULTRA (3 ks)",
      description:
        "Šošovky s technológiou MoistureSeal na zachovanie 95 % vlhkosti počas 16 hodín.",
    },
    hu: {
      title: "Bausch & Lomb ULTRA (3 db)",
      description:
        "MoistureSeal technológiájú lencsék, amelyek 16 órán át megőrzik nedvességtartalmuk 95%-át.",
    },
  },
  "sunglass-alvaro-gradient-9": {
    en: {
      title: "Alvaro Gradient sunglasses",
      description: "Gradient-tinted sunglasses for comfortable driving.",
    },
    sk: {
      title: "Slnečné okuliare Alvaro Gradient",
      description:
        "Slnečné okuliare s prechodovým tónovaním na pohodlné šoférovanie.",
    },
    hu: {
      title: "Alvaro Gradient napszemüveg",
      description: "Színátmenetes napszemüveg a kényelmes vezetéshez.",
    },
  },
  "sunglass-dacchi-square-7": {
    en: {
      title: "Dacchi Square sunglasses",
      description: "Classic square sunglasses made from durable material.",
    },
    sk: {
      title: "Slnečné okuliare Dacchi Square",
      description: "Klasické štvorcové slnečné okuliare z odolného materiálu.",
    },
    hu: {
      title: "Dacchi Square napszemüveg",
      description: "Klasszikus, szögletes napszemüveg tartós anyagból.",
    },
  },
  "sunglass-maxima-oversize-3": {
    en: {
      title: "Maxima Oversize sunglasses",
      description: "Oversized sunglasses for coverage and a distinctive look.",
    },
    sk: {
      title: "Slnečné okuliare Maxima Oversize",
      description: "Veľké slnečné okuliare pre ochranu a výrazný štýl.",
    },
    hu: {
      title: "Maxima Oversize napszemüveg",
      description:
        "Nagyméretű napszemüveg a védelemért és a karakteres megjelenésért.",
    },
  },
  "sunglass-maxima-polarized-12": {
    en: {
      title: "Maxima Polarized sunglasses",
      description: "High-quality polarising filter for glare protection.",
    },
    sk: {
      title: "Slnečné okuliare Maxima Polarized",
      description: "Kvalitný polarizačný filter na ochranu pred odleskami.",
    },
    hu: {
      title: "Maxima Polarized napszemüveg",
      description: "Kiváló minőségű polarizációs szűrő a tükröződés ellen.",
    },
  },
  "sunglass-owlet-cateye-2": {
    en: {
      title: "Owlet Sun Cat-Eye sunglasses",
      description: "Women’s cat-eye sunglasses with gradient lenses.",
    },
    sk: {
      title: "Slnečné okuliare Owlet Sun Cat-Eye",
      description:
        "Dámske slnečné okuliare v tvare mačacích očí s prechodovými šošovkami.",
    },
    hu: {
      title: "Owlet Sun Cat-Eye napszemüveg",
      description: "Női macskaszem napszemüveg színátmenetes lencsékkel.",
    },
  },
  "sunglass-owlet-fashion-11": {
    en: {
      title: "Owlet Fashion sunglasses",
      description: "Fashion sunglasses with a distinctive geometric frame.",
    },
    sk: {
      title: "Slnečné okuliare Owlet Fashion",
      description: "Módne slnečné okuliare s výrazným geometrickým rámom.",
    },
    hu: {
      title: "Owlet Fashion napszemüveg",
      description: "Divatos napszemüveg jellegzetes geometrikus kerettel.",
    },
  },
  "sunglass-polo-club-aviator-1": {
    en: {
      title: "Polo Club Aviator sunglasses",
      description:
        "Classic aviators with polarised lenses and 100% UV protection.",
    },
    sk: {
      title: "Slnečné okuliare Polo Club Aviator",
      description:
        "Klasické okuliare typu aviator s polarizačnými šošovkami a 100 % ochranou pred UV žiarením.",
    },
    hu: {
      title: "Polo Club Aviator napszemüveg",
      description:
        "Klasszikus pilótaszemüveg polarizált lencsékkel és 100%-os UV-védelemmel.",
    },
  },
  "sunglass-polo-club-wayfarer-10": {
    en: {
      title: "Polo Club Wayfarer sunglasses",
      description: "Wayfarer sunglasses with mirrored polarised lenses.",
    },
    sk: {
      title: "Slnečné okuliare Polo Club Wayfarer",
      description:
        "Slnečné okuliare v štýle Wayfarer so zrkadlovými polarizačnými šošovkami.",
    },
    hu: {
      title: "Polo Club Wayfarer napszemüveg",
      description: "Wayfarer fazon tükrös, polarizált lencsékkel.",
    },
  },
  "sunglass-twenty-metal-14": {
    en: {
      title: "Twenty Metal sunglasses",
      description: "Stylish sunglasses with a lightweight metal frame.",
    },
    sk: {
      title: "Slnečné okuliare Twenty Metal",
      description: "Štýlové slnečné okuliare s ľahkým kovovým rámom.",
    },
    hu: {
      title: "Twenty Metal napszemüveg",
      description: "Stílusos napszemüveg könnyű fémkerettel.",
    },
  },
  "sunglass-twenty-sport-5": {
    en: {
      title: "Twenty Sport sunglasses",
      description: "Streamlined sports sunglasses for outdoor activities.",
    },
    sk: {
      title: "Slnečné okuliare Twenty Sport",
      description:
        "Aerodynamické športové slnečné okuliare na aktívny oddych v prírode.",
    },
    hu: {
      title: "Twenty Sport napszemüveg",
      description: "Áramvonalas sportnapszemüveg szabadtéri tevékenységekhez.",
    },
  },
  "sunglass-vido-round-8": {
    en: {
      title: "Vido Round sunglasses",
      description: "Round sunglasses with slim metal temples.",
    },
    sk: {
      title: "Slnečné okuliare Vido Round",
      description: "Okrúhle slnečné okuliare s tenkými kovovými stranicami.",
    },
    hu: {
      title: "Vido Round napszemüveg",
      description: "Kerek napszemüveg vékony fémszárakkal.",
    },
  },
};

export function localizeProduct(product: ProductSummary, locale: Locale) {
  const translated =
    locale === "uk" ? undefined : translations[product.id]?.[locale];
  return { ...product, ...translated, lang: translated ? locale : "uk" };
}
