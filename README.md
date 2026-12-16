# Yol atlası

ABŞ-ın 50 ştatını və Avropanın 50 ölkəsini xəritədə, oyunla və küçə ipucları ilə öyrədən sayt. Azərbaycan, ingilis, türk və rus dillərindədir, məlumatı bir SQLite bazasından oxuyur.

İki modul var: `/abs/` və `/avropa/`. Hər birində eyni bölmələrdir, nəticələr ayrı saxlanılır.

- **Canlı xəritə**: bölgələr, saat qurşaqları, əhali, birliyə (ABŞ, Avropa İttifaqı) qoşulma tarixi, görməli yerlər
- **Hər ştatın və ölkənin səhifəsi**: paytaxt, faktlar, qonşular, yol nişanı, nömrə və küçə əlamətləri
- **Öyrənmə yolu**: dayanacaqlar, hər birinin sonunda yoxlama
- **9 oyun**: o cümlədən GeoGuessr və OpenGuesser üçün «Haradayam?»
- **Küçədə tanı**: gördüyün detalları seçirsən, xəritədə uyğun yerlər qalır

## Başlamaq

Node 22.23.4 və ya daha yenisi lazımdır.

```bash
npm install
npm run dev
```

Sayt http://localhost:4321 ünvanında açılır.

| Əmr                  | Nə edir                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `npm run dev`        | yerli server, dəyişikliklər dərhal görünür                                                |
| `npm run build`      | hazır saytı `dist/` qovluğuna yığır                                                       |
| `npm run preview`    | yığılmış saytı açır                                                                       |
| `npm run check`      | TypeScript və ESLint                                                                      |
| `npm test`           | məlumat və məntiq testləri (Vitest)                                                       |
| `npm run test:e2e`   | brauzer testləri (Playwright)                                                             |
| `npm run app:mac`    | saytı Mac proqramına çevirir və Applications qovluğuna qoyur                              |
| `npm run db:studio`  | bazanı brauzerdə cədvəl kimi açır, orada redaktə etmək olur                               |
| `npm run db:migrate` | `src/db/schema.ts` dəyişəndən sonra cədvəlləri yeniləyir                                  |
| `npm run geo`        | xəritə məlumatını yenidən yaradır                                                         |
| `npm run og`         | hər modul və dil üçün paylaşma şəklini (`public/og/`) çəkir, `npm run dev` açıq olmalıdır |

Brauzer testləri üçün bir dəfə `npx playwright install chromium` işlət və ya kompüterdəki brauzeri göstər:

```bash
PW_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" npm run test:e2e
```

## Mac proqramı

```bash
npm run app:mac
```

«Yol atlası» proqramını Applications qovluğuna qurur. Saytın hazır nüsxəsi proqramın içindədir, ona görə server və internet lazım deyil. Kod və ya baza dəyişəndən sonra eyni əmri yenidən işlət: proqram təzələnir, nəticələr qalır. Yığmaq üçün Xcode və ya onun əmr alətləri (`xcode-select --install`) lazımdır.

Proqramın kodu `desktop/main.swift` faylındadır. Yalnız yığıldığı Mac üçündür: başqalarına paylamaq üçün Apple Developer hesabı ilə imzalanmalıdır.

## Texnologiya

| Nə                              | Niyə                                                               |
| ------------------------------- | ------------------------------------------------------------------ |
| Astro 7                         | Hər səhifə hazır HTML-dir: tez açılır və axtarış sistemləri oxuyur |
| React 19                        | Yalnız xəritə, oyunlar və seçim aləti üçün                         |
| TypeScript (strict)             | Tərcümədə çatışmayan mətni də yığma zamanı tapır                   |
| SQLite, Drizzle ORM             | Bütün məlumat bir faylda, cədvəllərin quruluşu TypeScript-də       |
| us-atlas, Natural Earth, d3-geo | Ştat və ölkə sərhədləri                                            |

Backend yoxdur: baza sayt yığılanda oxunur, ziyarətçiyə hazır səhifə gedir. Oyun nəticələri istifadəçinin brauzerində (`localStorage`) qalır. Hesab, ümumi reytinq cədvəli kimi ziyarətçinin yazdığı məlumat lazım olanda ayrıca server və baza qurulmalıdır.

## Məlumat bazası

`db/atlas.db` bütün məlumatın yeganə mənbəyidir və git-də saxlanılır. Ortaq faktlar `places` cədvəlindədir, yalnız bir modula aid olanlar `states` və `countries` cədvəllərində. Mətnlər hər dil üçün ayrıca sətirdir (`place_texts`, `clue_texts`…). `atlas` sütunu sətrin hansı modula aid olduğunu göstərir, ştatların açarı `US-TX`, ölkələrinki `AZ` şəklindədir. Sütunların izahı `src/db/schema.ts` faylındadır.

Məlumatı dəyişmək:

1. `npm run db:studio` ilə və ya IDE-nin baza alətində `db/atlas.db` faylını aç, dəyiş, yadda saxla. `npm run dev` açıqdırsa, səhifə özü yenilənir.
2. `npm test` işlət: ştatların və ölkələrin sayını, əhalinin cəmini, əlaqələri yoxlayır.
3. `db/atlas.db` faylını commit et. Sayt növbəti yığmada yenilənir.

Hansısa dildə mətn çatmırsa, `npm run build` dayanır və cədvəlin, dilin, sətrin adını yazır.

Düymə və başlıq kimi interfeys mətnləri bazada deyil: ortaq olanlar `src/i18n/<dil>/index.ts`, modula aid olanlar `src/atlases/<modul>/ui/<dil>.ts` faylındadır.

## Quruluş

```
db/               məlumat bazası və onun miqrasiyaları
desktop/          Mac proqramının pəncərəsi və ikonu
src/
  atlases/us/     ABŞ modulu: xəritə, mətnlər, nömrə və dirək rəsmləri, öz bölmələri
  atlases/europe/ Avropa modulu, eyni quruluşda
  db/             cədvəllərin quruluşu, sorğular, bazanı koda qoşan Vite plagini
  config/         dillər, reklam yerləri
  i18n/<dil>/     hər iki modulun ortaq interfeys mətnləri
  i18n/routes     səhifə ünvanları
  lib/            məntiq: oyun, axtarış, marşrut, nəticələr (testləri tests/unit-dədir)
  components/     xəritə, oyunlar, kartlar: modulu parametr kimi alır
  views/          səhifələrin məzmunu, modulu və dili parametr kimi alır
  pages/          bir fayl bütün modulların və dillərin bütün səhifələrini yaradır
scripts/          xəritə məlumatını, paylaşma şəkillərini və Mac proqramını yaradan skriptlər
```

Dil və modul cütü kodda `Edition` adlanır: `{ atlas: 'europe', locale: 'az' }`. Səhifə yalnız öz modulunun və dilinin məlumatını yükləyir.

## Yeni modul əlavə etmək

1. `src/atlases/types.ts`: modulun adını, yerlərin kodlarını və bölgələri yaz.
2. `src/atlases/europe/` qovluğunu nümunə götür, `src/atlases/<modul>/` yarat.
3. Bazada `places` və mətn cədvəllərinə sətirləri yaz, sərhədləri `scripts/build-geo.mjs`-ə əlavə et.
4. `src/i18n/routes.ts`: ünvanları yaz.
5. `npm run check`, `npm test` və `npm run build` nəyin çatmadığını göstərir.

## Yeni dil əlavə etmək

1. `src/config/locales.ts`: dilin kodunu əlavə et.
2. `src/i18n/az/` qovluğunu və hər modulun `ui/az.ts`, `content/az.ts` fayllarını kopyala, tərcümə et.
3. Bazada `_texts` ilə bitən cədvəllərə bu dilin sətirlərini yaz.
4. `npm run check` və `npm run build` nəyin çatmadığını göstərir: ünvanlar, mətnlər, qoşulmalar.
5. `scripts/build-og.mjs`-də alt yazıları yaz və `npm run og` işlət.

## Yayımlamaq

Sayt statikdir, istənilən statik hostinqdə işləyir. Cloudflare Pages üçün:

- Build command: `npm run build`
- Output directory: `dist`
- Dəyişən: `SITE_URL` = saytın ünvanı

Vercel-in pulsuz (Hobby) planı kommersiya məqsədli saytlara icazə vermir, reklam olacaqsa, uyğun deyil.

## Dəstək düyməsi və reklam

Hər ikisi hazırdır, amma dəyəri yazılana qədər görünmür. Nümunə `.env.example` faylındadır.

- `PUBLIC_SUPPORT_URL`: aşağıda «Layihəyə dəstək ol» keçidi yaranır.
- `PUBLIC_ADSENSE_CLIENT` və `src/config/ads.ts`: reklam yerləri açılır.

Google AdSense [dəstəkləmədiyi dildə olan səhifədə](https://support.google.com/adsense/answer/9727) reklama icazə vermir və Azərbaycan dili siyahıda yoxdur. Ona görə `src/config/locales.ts`-də `az` üçün `adsense: false` yazılıb. İngilis, türk və rus səhifələrində icazə var. Reklam açılanda məxfilik səhifəsi yenilənməli, `ads.txt` və Avropa üçün razılıq pəncərəsi əlavə olunmalıdır.

## Mənbələr

Tam siyahı saytın «Mənbələr» səhifəsindədir. Şəkillər Wikimedia Commons-dandır, müəllif və lisenziyaları bazanın `photos` cədvəlindədir. Yol nişanları ictimai mülkiyyətdir.
