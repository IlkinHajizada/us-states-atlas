# ABŞ yol atlası

ABŞ-ın 50 ştatını xəritədə, oyunla və küçə ipucları ilə öyrədən statik sayt. Dili Azərbaycan dilidir, quruluşu başqa dillər əlavə etməyə hazırdır.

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

| Əmr                | Nə edir                                                                        |
| ------------------ | ------------------------------------------------------------------------------ |
| `npm run dev`      | yerli server, dəyişikliklər dərhal görünür                                     |
| `npm run build`    | hazır saytı `dist/` qovluğuna yığır                                            |
| `npm run preview`  | yığılmış saytı açır                                                            |
| `npm run check`    | TypeScript və ESLint                                                           |
| `npm test`         | məlumat və məntiq testləri (Vitest)                                            |
| `npm run test:e2e` | brauzer testləri (Playwright)                                                  |
| `npm run geo`      | xəritə məlumatını yenidən yaradır                                              |
| `npm run og`       | paylaşma şəklini (`public/og.png`) yenidən çəkir, `npm run dev` açıq olmalıdır |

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
| us-atlas, d3-geo    | Ştat sərhədləri, ABŞ Siyahıyaalma Bürosunun məlumatı               |

Server və verilənlər bazası yoxdur. Nəticələr istifadəçinin brauzerində (`localStorage`) qalır.

## Quruluş

```
src/
  config/      dillər, reklam yerləri
  data/        dildən asılı olmayan məlumat: ştatlar, ipucları, xəritə, şəkil müəllifləri
  i18n/az/     bütün Azərbaycan mətnləri
  i18n/routes  səhifə ünvanları
  lib/         məntiq: oyun, axtarış, marşrut, nəticələr (testləri tests/unit-dədir)
  components/  xəritə, oyunlar, kartlar
  views/       səhifələrin məzmunu, dili parametr kimi alır
  pages/       ünvanlar, hər biri bir view çağırır
scripts/       xəritə məlumatını yaradan skript
```

## Yeni dil əlavə etmək

1. `src/config/locales.ts`: dilin kodunu əlavə et.
2. `src/i18n/az/` qovluğunu kopyala və tərcümə et, `src/i18n/index.ts`-də qoş.
3. `src/i18n/routes.ts`: ünvanları yaz.
4. `src/pages/<kod>/`: eyni səhifələri `locale="<kod>"` ilə yarat.

`npm run check` çatışmayan hər mətni göstərir.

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

Google AdSense [dəstəkləmədiyi dildə olan səhifədə](https://support.google.com/adsense/answer/9727) reklama icazə vermir və Azərbaycan dili siyahıda yoxdur. Ona görə `src/config/locales.ts`-də `az` üçün `adsense: false` yazılıb. AdSense üçün ingilis, türk və ya rus versiyası lazımdır. Reklam açılanda məxfilik səhifəsi yenilənməli, `ads.txt` və Avropa üçün razılıq pəncərəsi əlavə olunmalıdır.

## Mənbələr

Tam siyahı saytın «Mənbələr» səhifəsindədir. Şəkillər Wikimedia Commons-dandır, müəllif və lisenziyaları `src/data/photos.json` faylındadır. Yol nişanları ictimai mülkiyyətdir.
