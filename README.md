# Band 7.5

IELTS Academic üçün şəxsi hazırlıq tətbiqi. Brauzerdə açılır, telefona və kompüterə proqram kimi qurulur, internetsiz də işləyir. Server və build addımı yoxdur, sadəcə statik fayllardır.

## İçində nə var

| Bölmə | Məzmun |
| --- | --- |
| Listening | 48 tam test (192 hissə, 1920 sual), onlardan 15-i çətin, və A1-C1 üçün 5 qısa mətn. Səs imtahan tempindədir, bir test yoxlama vaxtı ilə 31-36 dəqiqə çəkir. Diktə, cümlə təkrarı, sual növünə görə məşq |
| Reading | 46 tam Academic test (138 mətn, 1840 sual), onlardan 6-sı çətin və A1-C1 üçün 5 mətn. Sual növünə görə məşq |
| Writing | 346 tapşırıq (Task 1, Task 2, məktub), 100-dən çox model cavab. Vaxt, söz sayı, AI balı |
| Speaking | 64 Part 1 mövzusu, 120 cue card, 16 müzakirə mövzusu. Tam imtahan 3 hissədir: 12 sual, 2 dəqiqəlik danışıq, 8-10 müzakirə sualı. AI examiner ilə canlı söhbət. Band 8 nümunə cavablar: hər kart, Part 1-in 256 sualı, Part 3-ün 52 sualı |
| AI ilə birlikdə | Writing cümlə-cümlə: AI hər cümləni oxuyur, səhvini və balını deyir, necə 7.5-ə qaldırmağı göstərir. Reading və Listening sual-sual, Speaking cavab-cavab |
| Köməkçi | Hər testdən, essedən və danışıqdan sonra səhvləri addım-addım təhlil: yerini tap, yenidən cavabla, izahını və tələni gör |
| Qrammatika | A1-C2, 204 dərs, azərbaycanca izah, MyECO videoları ilə |
| İfadələr | 206 idiom, 172 phrasal verb, 250 söz birləşməsi: tərcümə, nümunə, səs, məşq |
| Tələffüz | Səslər, səs cütləri, -ed və -s, vurğu, birləşmə, intonasiya, çətin sözlər, cümlə təkrarı |
| Podcast və audio | 10 podcast, 6 məqalə, 6 hekayə (mətni ilə, səsli), BBC podcastları, 16 LibriVox səsli kitabı |
| Lüğət | 14 154 sözlük offline lüğət, onlardan 9 658-i A1-C2 üzrə dərslərə bölünüb, aralıqlı təkrar kartları |
| Kitablar və videolar | 62 sadələşdirilmiş hekayə (diktor səsi və söz siyahısı ilə), 86 klassik kitab, 246 video dərs, öz PDF, EPUB, TXT və MP3 faylların |
| Alətlər | Səviyyə testi, tam imtahan, zəif nöqtələr, səhv dəftəri, AI müəllim, tərcümə, mətn yoxlama, qeyd dəftəri |

Tam testin quruluşu rəsmi formata uyğundur: Listening 4 hissə, 40 sual, səs bir dəfə, hissədən əvvəl oxu vaxtı, sonda 2 dəqiqə yoxlama. Reading 3 mətn, 40 sual, 60 dəqiqə. Writing 20 və 40 dəqiqə. Speaking 11-14 dəqiqə. Ekran kompüter imtahanı kimidir: aşağıda sual nömrələri, "Sonra bax" işarəsi, sürüşdürmə, mətndə işarələmə.

Mətndə istənilən ingiliscə sözə toxun, tərcüməsi açılır. Cümləni seç, tərcümə et, işarələ və ya qeyd götür.

## Necə açmaq olar

Sayt: https://adammammadov.github.io/BAND-7.5/

GitHub Pages ilə işləyir: Settings, Pages, Deploy from a branch, `main` və `/ (root)`. Hər push-dan bir neçə dəqiqə sonra özü yenilənir.

`move/` köhnə Vercel ünvanındakı kiçik səhifədir: cihazın son nəticələrini göndərir və yeni ünvanı açır. `vercel.json` Vercel-də yeni nüsxələrin yaranmasını dayandırır.

Öz kompüterində:

```bash
python3 -m http.server 8000
```

Sonra `http://localhost:8000` ünvanını aç. `index.html` faylını birbaşa iki kliklə açmaq işləmir, çünki modullar və offline rejim http(s) tələb edir.

## Offline

İlk açılışda proqram, testlər və lüğət cihazda saxlanılır. Səslər və kitablar üçün Ayarlar bölməsində lazım olan qrupun yanında "Yüklə" bas (hamısı təxminən 350 MB).

| Offline işləyir | İnternet lazımdır |
| --- | --- |
| Bütün testlər və səslər, qrammatika, kartlar, kitablar, söz tərcüməsi, qayda yoxlaması, ifadələr, tələffüz, köməkçi, podcastlar, qeydlər, səs yazısı, saxlanmış AI testləri | AI müəllim, AI balı, canlı söhbət, yeni AI testləri, BBC, LibriVox və VOA səsləri, cümlənin bütöv tərcüməsi, LanguageTool, videolar |

## AI müəllim

1. [aistudio.google.com/apikey](https://aistudio.google.com/apikey) ünvanında pulsuz Gemini açarı yarat.
2. Saytda Ayarlar, AI müəllim bölməsinə yapışdır, "Saxla və yoxla" bas.

Açar brauzerdə, cihazları qoşsan həm də şifrələnmiş nüsxədə qalır. Onu heç vaxt bu repoya yazma. Pulsuz planda gündəlik limit var, dolanda ertəsi gün açılır.

Nəticələr brauzerin yaddaşındadır. Bütün cihazlarda eyni olsun deyə Ayarlar bölməsində cihazları qoş:

1. Kompüterdə GitHub-da yalnız "gist" icazəsi olan kod yarat (Ayarlardakı link hazır səhifəni açır) və yapışdır.
2. Çıxan QR kodu telefonun və planşetin kamerası ilə skan et.

Nəticələr sənin GitHub hesabında gizli gist faylında şifrələnmiş saxlanılır, hər cihaz öz dəyişikliyini ora əlavə edir. Offline işlədiklərin internet gələndə göndərilir. İstəsən, Ayarlardan ehtiyat nüsxəni fayl kimi də yükləyə bilərsən.

## Dəyişiklik edəndə

Hər dəyişiklikdən sonra offline keşin siyahısını yenilə:

```bash
node tools/build-sw.mjs
```

Testlərin cavablarını və nömrələrini yoxlamaq üçün:

```bash
node tools/check.mjs
```

Məzmunun mətn mənbəyi `src/` qovluğundadır. Onu dəyişəndən sonra müvafiq əmri işlət:

| Mənbə | Əmr | Nəticə |
| --- | --- | --- |
| `src/reading`, `src/listening`, `src/notes` | `node tools/build-tests.mjs` | `data/r`, `data/l`, `data/bank.json` |
| `src/writing` | `node tools/build-writing.mjs` | `data/writing-bank.json`, `data/essays.json` |
| `src/pod` | `node tools/build-pod.mjs` | `data/pod`, `data/pod.json` |

`tools/tts.py` test və podcast səslərini, `tools/sprite.py` söz və ifadə səslərini yaradır. `js/views/` səhifələrdir.

## Mənbələr və lisenziyalar

- Testlər, dərslər və model cavablar bu layihə üçün AI köməyi ilə yazılıb, heç bir dərslikdən köçürülməyib. Mətnlərdəki və qrafiklərdəki rəqəmlər məşq üçündür, elmi mənbə kimi istifadə etmə. Rəsmi IELTS materialı deyil, IELTS sahibləri ilə əlaqəsi yoxdur. Ballar təxminidir.
- Lüğətin bir hissəsi [English Wiktionary](https://en.wiktionary.org) məlumatıdır ([kaikki.org](https://kaikki.org) vasitəsilə), CC BY-SA 4.0. Qalan hissəsi Gemini ilə hazırlanıb, səhv ola bilər.
- Klassik kitablar [Project Gutenberg](https://www.gutenberg.org) mətnləridir. Sadələşdirilmiş hekayələr və onların səsi [VOA Learning English](https://learningenglish.voanews.com) materialıdır (ictimai mülkiyyət), səs VOA serverindən açılır.
- Listening, podcast və ifadə səsləri [Kokoro](https://github.com/hexgrad/kokoro) ilə yaradılıb (Apache 2.0).
- Şriftlər: Literata və Onest (SIL Open Font License).
- BBC podcastları BBC-nin açıq RSS lentindən, səsli kitablar [LibriVox](https://librivox.org) (ictimai mülkiyyət) serverindən birbaşa səslənir, bu repoda saxlanmır.
- Videolar YouTube-dan açılır, hüquqları öz kanallarına məxsusdur.
