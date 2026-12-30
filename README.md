# Band 7.5

IELTS Academic üçün şəxsi hazırlıq tətbiqi. Brauzerdə açılır, telefona və kompüterə proqram kimi qurulur, internetsiz də işləyir. Server və build addımı yoxdur, sadəcə statik fayllardır.

## İçində nə var

| Bölmə | Məzmun |
| --- | --- |
| Listening | 2 tam test (80 sual) və A1-C1 üçün 5 qısa mətn, səsli. Diktə məşqi, sətir-sətir mətn, sürət |
| Reading | 2 tam Academic test (80 sual) və A1-C1 üçün 5 mətn. Hər cavabın izahı və mətndəki yeri |
| Writing | 6 Task 1, 15 Task 2, 2 məktub. Vaxt, söz sayı, səhv yoxlama, AI balı, model cavablar |
| Speaking | 12 Part 1 mövzusu, 16 cue card, tam imtahan, səs yazısı, AI balı, səs cütləri, təkrarlama |
| Qrammatika | A1-C2, 35 mövzu, 159 sual, azərbaycanca izah |
| Lüğət | 10 878 sözlük offline lüğət, 150 IELTS birləşməsi, aralıqlı təkrar kartları |
| Kitablar və videolar | 14 klassik kitab, 47 seçilmiş YouTube dərsi, öz PDF, EPUB, TXT və MP3 faylların |
| Alətlər | Səviyyə testi, tam imtahan, zəif nöqtələr, səhv dəftəri, AI müəllim, tərcümə, mətn yoxlama, qeyd dəftəri |

Mətndə istənilən ingiliscə sözə toxun, tərcüməsi açılır. Cümləni seç, tərcümə et, işarələ və ya qeyd götür.

## Necə açmaq olar

Vercel: New Project, bu repo, Framework Preset "Other", Deploy.

GitHub Pages: Settings, Pages, Deploy from a branch, `main` və `/ (root)`.

Öz kompüterində:

```bash
python3 -m http.server 8000
```

Sonra `http://localhost:8000` ünvanını aç. `index.html` faylını birbaşa iki kliklə açmaq işləmir, çünki modullar və offline rejim http(s) tələb edir.

## Offline

İlk açılışda proqram, testlər və lüğət cihazda saxlanılır. Səslər və kitablar üçün Ayarlar bölməsində "Hər şeyi offline üçün yüklə" düyməsini bir dəfə bas.

| Offline işləyir | İnternet lazımdır |
| --- | --- |
| Bütün testlər və səslər, qrammatika, kartlar, kitablar, söz tərcüməsi, qayda yoxlaması, qeydlər, səs yazısı, saxlanmış AI testləri | AI müəllim, AI balı, yeni AI testləri, cümlənin bütöv tərcüməsi, LanguageTool, videolar |

## AI müəllim

1. [aistudio.google.com/apikey](https://aistudio.google.com/apikey) ünvanında pulsuz Gemini açarı yarat.
2. Saytda Ayarlar, AI müəllim bölməsinə yapışdır, "Saxla və yoxla" bas.

Açar yalnız brauzerdə qalır. Onu heç vaxt bu repoya yazma. Pulsuz planda gündəlik limit var, dolanda ertəsi gün açılır.

Nəticələr brauzerin yaddaşındadır. Başqa cihaza keçmək üçün Ayarlar bölməsindən ehtiyat nüsxəni yüklə və orada bərpa et.

## Dəyişiklik edəndə

Hər dəyişiklikdən sonra offline keşin siyahısını yenilə:

```bash
node tools/build-sw.mjs
```

Testlərin cavablarını və nömrələrini yoxlamaq üçün:

```bash
node tools/check.mjs
```

`data/` testlər və dərslər, `js/views/` səhifələr, `tools/tts.py` listening səsləri, `tools/books.py` kitablar.

## Mənbələr və lisenziyalar

- Testlər, dərslər və model cavablar bu layihə üçün yazılıb. Rəsmi IELTS materialı deyil, IELTS sahibləri ilə əlaqəsi yoxdur. Ballar təxminidir.
- Lüğətin bir hissəsi [English Wiktionary](https://en.wiktionary.org) məlumatıdır ([kaikki.org](https://kaikki.org) vasitəsilə), CC BY-SA 4.0. Qalan hissəsi Gemini ilə hazırlanıb, səhv ola bilər.
- Kitablar [Project Gutenberg](https://www.gutenberg.org) mətnləridir.
- Listening səsləri [Kokoro](https://github.com/hexgrad/kokoro) ilə yaradılıb (Apache 2.0).
- Şriftlər: Literata və Onest (SIL Open Font License).
- Videolar YouTube-dan açılır, hüquqları öz kanallarına məxsusdur.
