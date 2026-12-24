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

| Əmr                   | Nə edir                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------- |
| `npm run dev`         | yerli server, dəyişikliklər dərhal görünür                                                |
| `npm run build`       | hazır saytı `dist/` qovluğuna yığır                                                       |
| `npm run preview`     | yığılmış saytı açır                                                                       |
| `npm run check`       | TypeScript və ESLint                                                                      |
| `npm test`            | məlumat və məntiq testləri (Vitest)                                                       |
| `npm run test:e2e`    | brauzer testləri (Playwright)                                                             |
| `npm run app:mac`     | saytı Mac proqramına çevirir və Applications qovluğuna qoyur                              |
| `npm run app:android` | Android üçün `build/yol-atlasi.apk` faylını yaradır                                       |
| `npm run app:ios`     | iPhone və iPad üçün `build/yol-atlasi.ipa` faylını yaradır                                |
| `npm run db:studio`   | bazanı brauzerdə cədvəl kimi açır, orada redaktə etmək olur                               |
| `npm run db:migrate`  | `src/db/schema.ts` dəyişəndən sonra cədvəlləri yeniləyir                                  |
| `npm run geo`         | xəritə məlumatını yenidən yaradır                                                         |
| `npm run og`          | hər modul və dil üçün paylaşma şəklini (`public/og/`) çəkir, `npm run dev` açıq olmalıdır |

Brauzer testləri üçün bir dəfə `npx playwright install chromium` işlət və ya kompüterdəki brauzeri göstər:

```bash
PW_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" npm run test:e2e
```

## Mac proqramı

```bash
npm run app:mac
```

«Yol atlası» proqramını Applications qovluğuna qurur. Saytın hazır nüsxəsi proqramın içindədir, ona görə server və internet lazım deyil. Kod və ya baza dəyişəndən sonra eyni əmri yenidən işlət: proqram təzələnir, nəticələr qalır. Yığmaq üçün Xcode və ya onun əmr alətləri (`xcode-select --install`) lazımdır.

Proqramın kodu `desktop/` qovluğundadır. Yalnız yığıldığı Mac üçündür: başqalarına paylamaq üçün Apple Developer hesabı ilə imzalanmalıdır.

## Telefon tətbiqləri

Mac proqramı kimi, saytın hazır nüsxəsi tətbiqin içindədir və internet lazım deyil. Kod `mobile/` qovluğundadır.

### Android

```bash
npm run app:android
```

`build/yol-atlasi.apk` faylını telefona göndər və aç. Telefon bu yolla quraşdırmaya icazə istəyəcək, icazə ver. Samsung-da «Auto Blocker» açıqdırsa, əvvəlcə onu söndür. Android 8 və daha yenisi lazımdır.

Yeni fayl köhnə tətbiqin üstünə quraşdırılır, nəticələr qalır. Bunun üçün fayl hər dəfə eyni açarla imzalanmalıdır: `~/.android/debug.keystore`. Açar itsə, telefondakı tətbiqi silib yenidən quraşdırmaq lazım gələcək.

Yığmaq üçün Java 17 və ya daha yenisi və Android SDK-nın iki hissəsi lazımdır: `sdkmanager "build-tools;36.1.0" "platforms;android-36"`.

### iPhone və iPad

```bash
npm run app:ios
```

Apple yalnız Apple hesabı ilə imzalanmış tətbiqi quraşdırmağa icazə verir, ona görə `build/yol-atlasi.ipa` faylı telefonda birbaşa açılmır. İmzalamağın ən asan yolu Xcode-dur:

1. Yuxarıdakı əmri işlət, sonra `mobile/ios/YolAtlasi.xcodeproj` faylını Xcode-da aç.
2. «Signing & Capabilities» bölməsində «Team» kimi öz Apple hesabını seç. Siyahıda yoxdursa, «Add an Account…» ilə əlavə et.
3. Telefonu kabellə qoş, yuxarıdakı siyahıdan seç və Run düyməsini bas.
4. Telefon istəsə, «Developer Mode»-u yandır və «VPN & Device Management» bölməsində hesabına etibar et.

Pulsuz hesabla tətbiq 7 gün açılır, sonra 3-cü addımı təkrarlamaq lazımdır. App Store və TestFlight üçün ödənişli Apple Developer hesabı lazımdır. iOS 16.4 və daha yenisi lazımdır.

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
mobile/           Android və iPhone tətbiqləri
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
scripts/          xəritə məlumatını, paylaşma şəkillərini və tətbiqləri yaradan skriptlər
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
