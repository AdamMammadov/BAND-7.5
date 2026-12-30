# Band 7.5

IELTS Academic üçün şəxsi hazırlıq tətbiqi. Brauzerdə açılır, telefona və kompüterə proqram kimi qurulur, internetsiz də işləyir. Server və build addımı yoxdur, sadəcə statik fayllardır.

## İçində nə var

| Bölmə | Məzmun |
| --- | --- |
| Listening | 24 tam test (96 hissə, 960 sual) və A1-C1 üçün 5 qısa mətn. Hamısı səsli. Diktə, cümlə təkrarı, sual növünə görə məşq |
| Reading | 32 tam Academic test (96 mətn, 1280 sual) və A1-C1 üçün 5 mətn. Sual növünə görə məşq |
| Writing | 87 Task 1, 124 Task 2, 2 məktub, 60-dan çox model cavab. Vaxt, söz sayı, AI balı |
| Speaking | 34 Part 1 mövzusu, 60 cue card, tam imtahan, AI examiner ilə canlı söhbət |
| Köməkçi | Hər testdən, essedən və danışıqdan sonra səhvləri addım-addım təhlil: yerini tap, yenidən cavabla, izahını və tələni gör |
| Qrammatika | A1-C2, 60 mövzu, 309 sual, azərbaycanca izah |
| İfadələr | 206 idiom, 172 phrasal verb, 250 söz birləşməsi: tərcümə, nümunə, səs, məşq |
| Tələffüz | Səslər, səs cütləri, -ed və -s, vurğu, birləşmə, intonasiya, çətin sözlər, cümlə təkrarı |
| Podcast və audio | 10 podcast, 6 məqalə, 6 hekayə (mətni ilə, səsli), BBC podcastları, LibriVox səsli kitabları |
| Lüğət | 10 878 sözlük offline lüğət, 150 IELTS birləşməsi, aralıqlı təkrar kartları |
| Kitablar və videolar | 14 klassik kitab, 47 seçilmiş YouTube dərsi, öz PDF, EPUB, TXT və MP3 faylların |
| Alətlər | Səviyyə testi, tam imtahan, zəif nöqtələr, səhv dəftəri, AI müəllim, tərcümə, mətn yoxlama, qeyd dəftəri |

Tam testin quruluşu rəsmi formata uyğundur: Listening 4 hissə, 40 sual, səs bir dəfə, hissədən əvvəl oxu vaxtı, sonda 2 dəqiqə yoxlama. Reading 3 mətn, 40 sual, 60 dəqiqə. Writing 20 və 40 dəqiqə. Speaking 11-14 dəqiqə. Ekran kompüter imtahanı kimidir: aşağıda sual nömrələri, "Sonra bax" işarəsi, sürüşdürmə, mətndə işarələmə.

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

İlk açılışda proqram, testlər və lüğət cihazda saxlanılır. Səslər və kitablar üçün Ayarlar bölməsində lazım olan qrupun yanında "Yüklə" bas (hamısı təxminən 130 MB).

| Offline işləyir | İnternet lazımdır |
| --- | --- |
| Bütün testlər və səslər, qrammatika, kartlar, kitablar, söz tərcüməsi, qayda yoxlaması, ifadələr, tələffüz, köməkçi, podcastlar, qeydlər, səs yazısı, saxlanmış AI testləri | AI müəllim, AI balı, canlı söhbət, yeni AI testləri, BBC və LibriVox, cümlənin bütöv tərcüməsi, LanguageTool, videolar |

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
- Kitablar [Project Gutenberg](https://www.gutenberg.org) mətnləridir.
- Listening, podcast və ifadə səsləri [Kokoro](https://github.com/hexgrad/kokoro) ilə yaradılıb (Apache 2.0).
- Şriftlər: Literata və Onest (SIL Open Font License).
- BBC podcastları BBC-nin açıq RSS lentindən, səsli kitablar [LibriVox](https://librivox.org) (ictimai mülkiyyət) serverindən birbaşa səslənir, bu repoda saxlanmır.
- Videolar YouTube-dan açılır, hüquqları öz kanallarına məxsusdur.
