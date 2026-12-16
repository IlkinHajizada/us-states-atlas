# ABŞ yol atlası

ABŞ-ın 50 ştatını xəritədə, oyunla və küçə ipucları ilə öyrədən sayt. Azərbaycan, ingilis, türk və rus dillərindədir, məlumatı bir SQLite bazasından oxuyur.

- **Canlı xəritə**: bölgələr, saat qurşaqları, əhali, birliyə qoşulma tarixi, görməli yerlər
- **50 ştat səhifəsi**: paytaxt, faktlar, qonşular, yol nişanı, nömrə və küçə əlamətləri
- **Öyrənmə yolu**: 9 dayanacaq, hər birinin sonunda yoxlama
- **9 oyun**: o cümlədən GeoGuessr və OpenGuesser üçün «Haradayam?»
- **Küçədə tanı**: gördüyün detalları seçirsən, xəritədə uyğun ştatlar qalır

## Başlamaq

Node 22.23.4 və ya daha yenisi lazımdır.

```bash
npm install
npm run dev
```

Sayt http://localhost:4321 ünvanında açılır.

| Əmr                  | Nə edir                                                                          |
| -------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`        | yerli server, dəyişikliklər dərhal görünür                                       |
| `npm run build`      | hazır saytı `dist/` qovluğuna yığır                                              |
| `npm run preview`    | yığılmış saytı açır                                                              |
| `npm run check`      | TypeScript və ESLint                                                             |
| `npm test`           | məlumat və məntiq testləri (Vitest)                                              |
| `npm run test:e2e`   | brauzer testləri (Playwright)                                                    |
| `npm run db:studio`  | bazanı brauzerdə cədvəl kimi açır, orada redaktə etmək olur                      |
| `npm run db:migrate` | `src/db/schema.ts` dəyişəndən sonra cədvəlləri yeniləyir                         |
| `npm run geo`        | xəritə məlumatını yenidən yaradır                                                |
| `npm run og`         | hər dil üçün paylaşma şəklini (`public/og/`) çəkir, `npm run dev` açıq olmalıdır |

Brauzer testləri üçün bir dəfə `npx playwright install chromium` işlət və ya kompüterdəki brauzeri göstər:

```bash
PW_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" npm run test:e2e
```

## Texnologiya

| Nə                  | Niyə                                                               |
| ------------------- | ------------------------------------------------------------------ |
| Astro 7             | Hər səhifə hazır HTML-dir: tez açılır və axtarış sistemləri oxuyur |
| React 19            | Yalnız xəritə, oyunlar və seçim aləti üçün                         |
| TypeScript (strict) | Tərcümədə çatışmayan mətni də yığma zamanı tapır                   |
| SQLite, Drizzle ORM | Bütün məlumat bir faylda, cədvəllərin quruluşu TypeScript-də       |
| us-atlas, d3-geo    | Ştat sərhədləri, ABŞ Siyahıyaalma Bürosunun məlumatı               |

Backend yoxdur: baza sayt yığılanda oxunur, ziyarətçiyə hazır səhifə gedir. Oyun nəticələri istifadəçinin brauzerində (`localStorage`) qalır. Hesab, ümumi reytinq cədvəli kimi ziyarətçinin yazdığı məlumat lazım olanda ayrıca server və baza qurulmalıdır.

## Məlumat bazası

`db/atlas.db` bütün məlumatın yeganə mənbəyidir və git-də saxlanılır. Faktlar bir dəfə yazılır (`states`, `clues`, `sights`, `holidays`…), mətnlər isə hər dil üçün ayrıca sətirdir (`state_texts`, `clue_texts`…). Sütunların izahı `src/db/schema.ts` faylındadır.

Məlumatı dəyişmək:

1. `npm run db:studio` ilə və ya IDE-nin baza alətində `db/atlas.db` faylını aç, dəyiş, yadda saxla. `npm run dev` açıqdırsa, səhifə özü yenilənir.
2. `npm test` işlət: ştatların sayını, əhalinin cəmini, əlaqələri yoxlayır.
3. `db/atlas.db` faylını commit et. Sayt növbəti yığmada yenilənir.

Hansısa dildə mətn çatmırsa, `npm run build` dayanır və cədvəlin, dilin, sətrin adını yazır.

Düymə və başlıq kimi interfeys mətnləri bazada deyil, `src/i18n/<dil>/ui.ts` faylındadır.

## Quruluş

```
db/            məlumat bazası və onun miqrasiyaları
src/
  db/          cədvəllərin quruluşu, sorğular, bazanı koda qoşan Vite plagini
  config/      dillər, reklam yerləri
  data/        bazadan gələn faktlar, çəkilmiş ipucu şəkilləri, xəritənin həndəsəsi
  i18n/<dil>/  interfeys mətnləri
  i18n/routes  səhifə ünvanları
  lib/         məntiq: oyun, axtarış, marşrut, nəticələr (testləri tests/unit-dədir)
  components/  xəritə, oyunlar, kartlar
  views/       səhifələrin məzmunu, dili parametr kimi alır
  pages/       bir fayl bütün dillərin bütün səhifələrini yaradır
scripts/       xəritə məlumatını və paylaşma şəkillərini yaradan skriptlər
```

## Yeni dil əlavə etmək

1. `src/config/locales.ts`: dilin kodunu əlavə et.
2. `src/i18n/az/` qovluğunu kopyala, `ui.ts` faylını tərcümə et.
3. Bazada `_texts` ilə bitən cədvəllərə bu dilin sətirlərini yaz.
4. `npm run check` və `npm run build` nəyin çatmadığını göstərir: ünvanlar, mətnlər, qoşulmalar.
5. `scripts/build-og.mjs`-də alt yazını yaz və `npm run og` işlət.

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
