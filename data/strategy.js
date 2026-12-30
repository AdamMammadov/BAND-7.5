export const exam = {
facts: [
['Listening', '30 dəq + 2 dəq yoxlama', '4 hissə, 40 sual. Səs BİR dəfə səslənir.'],
['Reading (Academic)', '60 dəq', '3 mətn, 40 sual. Əlavə vaxt verilmir.'],
['Writing', '60 dəq', 'Task 1: 150+ söz (20 dəq). Task 2: 250+ söz (40 dəq), 2 qat çox bal.'],
['Speaking', '11-14 dəq', '3 hissə, canlı examiner ilə.']
],
note: '2026-cı ilin ortasından IELTS kağızda keçirilmir, bütün testlər kompüterdədir (bəzi mərkəzlərdə yalnız Writing kağızda seçilə bilər). Məzmun, sual növləri və qiymətləndirmə dəyişməyib. Qeydiyyatdan əvvəl öz mərkəzindən dəqiqləşdir.',
bands: {
listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]],
reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]]
},
overall: 'Ümumi bal dörd bölmənin ortasıdır, .25 və .75 yuxarı yuvarlaqlaşır: 7 + 7.5 + 6.5 + 6.5 = 27.5 / 4 = 6.875 > 7.0. Yəni 7.0 üçün hər bölmədən 7 almaq lazım deyil. Azərbaycanlı namizədlər üçün ən real yol: Listening və Reading-dən 7.5-8 götürüb Writing 6.5-ni kompensasiya etmək.'
};
export default [
{ id: 's-gen', skill: 'exam', t: 'İmtahan günü və ümumi qaydalar', body: `
- **Səhv cavaba görə bal çıxılmır.** Heç bir sualı boş qoyma, bilmirsənsə təxmin et.
- Söz limitini aşma: "NO MORE THAN TWO WORDS" yazılıbsa, üç söz avtomatik 0-dır, hətta mənası düzgün olsa belə.
- Yazılış səhvi = 0 bal (Listening və Reading). Britaniya və Amerika yazılışı hər ikisi qəbul olunur.
- Böyük-kiçik hərf fərq etmir. Tamamilə böyük hərflə yazmaq olar.
- Kompüterdə mətni işarələyib **highlight** və **note** əlavə etmək mümkündür. Bu saytdakı testlərdə eyni cür işarələ, vərdiş yaransın.
- Klaviatura: Writing üçün ingilis klaviaturasında sürətli yaza bilmək vacibdir. Hər gün 10 dəqiqə yaz.
- İmtahan günü sənədin (pasport/ŞV) qeydiyyatda göstərdiyin sənəd olmalıdır.` },
{ id: 's-l1', skill: 'listening', t: 'Listening: ümumi strategiya', body: `
1. **Fasilədə sualları oxu və cavabın növünü təxmin et**: isim? rəqəm? yer adı? cəm? "a ___" görürsənsə, tək isim gələcək.
2. Açar sözlərin **sinonimini** gözlə. Sualda "cheap" varsa, audioda "it won't cost you much" eşidəcəksən.
3. Cavablar həmişə **ardıcıl** gəlir. 7-ni qaçırdınsa, dərhal 8-ə keç. Bir itki iki itkidən yaxşıdır.
4. Son 2 dəqiqədə yazılışı, cəm -s-i və söz limitini yoxla.
**Tələlər**
- **Dəyişən cavab**: "Tuesday... oh no, sorry, Wednesday". Dinlə: *actually, but, sorry, no wait, instead, I meant*.
- **Üç variantın hamısı səslənir.** Eşitdiyin söz variantda varsa, bu hələ cavab deyil.
- **used to / originally / last year**: köhnə məlumatdır, adətən tələdir.
- **fifteen / fifty**: vurğuya bax: fif**TEEN**, **FIF**ty.
- Başqasının fikri: "People think..., but in fact..."` },
{ id: 's-l2', skill: 'listening', t: 'Listening: hissə-hissə taktika', body: `
**Part 1 (dialoq, form)**: ən asan 10 bal. Hədəf 9-10/10. Hərfləmə, tarix, telefon, qiymət məşq et. A-E-I və G-J hərflərini qarışdırma.
**Part 2 (monoloq, map, MCQ)**: xəritədə əvvəl "you are here" nöqtəsini tap. İfadələr: *opposite, next to, past the, at the far end, on your left as you enter*.
**Part 3 (2-4 nəfər, akademik)**: kimin nə dediyinə fikir ver. Razılaşma: *exactly, fair enough, good point*. Etiraz: *I'm not sure, hmm, but*. Matching-də variantları yox, sualları izlə.
**Part 4 (mühazirə, fasiləsiz)**: qeyd tamamlama. Müəllimin keçid sözləri yol göstərir: *Now let's turn to, the second reason, finally*. Başlıqlar üzrə hərəkət et.
**7.5 üçün**: 32-34 düzgün cavab lazımdır. Yəni Part 1+2-dən 18, Part 3+4-dən 14-16.` },
{ id: 's-r1', skill: 'reading', t: 'Reading: vaxt və ümumi strategiya', body: `
**Vaxt**: Passage 1: 15 dəq, Passage 2: 20 dəq, Passage 3: 25 dəq. Bir suala 1.5 dəqiqədən çox sərf etmə, işarələ və keç.
1. Başlığı və hər abzasın ilk cümləsini oxu (2 dəq).
2. Suala bax, **dəyişməyən açar söz** seç: ad, tarix, rəqəm, termin.
3. Mətndə həmin yeri tap, ətrafındakı 2-3 cümləni **diqqətlə** oxu.
4. Cavab mətndəki sözün **parafrazıdır**. Eyni sözü görəndə şübhələn.
**Ardıcıl gələn suallar**: TFNG, YNNG, MCQ, sentence/notes completion. **Ardıcıl gəlməyən**: matching headings, matching information, matching features.
Abzas daxilində dönüş sözləri ən vacib yerdir: *however, yet, but, in fact, despite*. Müəllifin fikri onlardan sonra gəlir.
**7.5 üçün**: 33-34 düzgün cavab.` },
{ id: 's-r2', skill: 'reading', t: 'True / False / Not Given: tələlər', body: `
- **TRUE**: mətn eyni fikri başqa sözlərlə deyir.
- **FALSE**: mətn **əksini** deyir. Mətndən sübut göstərə bilirsən.
- **NOT GIVEN**: mövzu var, amma bu konkret iddia nə təsdiq, nə inkar olunur.
**Test**: "Mətndən bunun yalan olduğunu göstərən cümləni göstərə bilərəm?" Bəli: FALSE. Yox: NOT GIVEN.
**Tələ sözlər**
- *all, every, only, always, never, most, the first*: bir söz bütün cavabı dəyişir.
- Müqayisə: "A is bigger than B" iddiası, mətndə yalnız A-nın böyüklüyü varsa: NOT GIVEN.
- Səbəb: mətndə iki hadisə var, amma səbəb əlaqəsi yoxdursa: NOT GIVEN.
- Öz biliyini istifadə etmə. Yalnız mətn.
**YES / NO / NOT GIVEN** eyni məntiqdir, amma fakt yox, **müəllifin fikri** soruşulur. Mətndə başqasının fikri (*critics claim*) müəllifinki deyil.` },
{ id: 's-r3', skill: 'reading', t: 'Matching headings və matching information', body: `
**Headings**
- Əvvəl başlıqları oxu, oxşarları yan-yana qoy, fərqini anla.
- Abzasın ilk 2 və son cümləsi adətən əsas fikri verir. Amma "however" ilə başlayan 3-cü cümləyə də bax.
- **Detal tələsi**: abzasda bir dəfə çəkilən söz başlıqda varsa, bu yəqin tələdir. Başlıq BÜTÜN abzası örtməlidir.
- Ən asan abzasdan başla, çətin olanı axıra saxla.
**Information (which paragraph contains...)**
- Bu sualı axırda et: mətni artıq tanıyırsan.
- Sualdakı ümumi söz növünə bax: *an example of, a reason why, a comparison, a reference to*.
- Eyni hərf iki dəfə istifadə oluna bilər (təlimatda yazılıbsa).` },
{ id: 's-r4', skill: 'reading', t: 'Boşluq doldurma, MCQ, sentence endings', body: `
**Completion**
- Boşluğun nitq hissəsini tap (isim, fel, sifət), tək və ya cəm.
- Sözü mətndən **olduğu kimi** köçür, formasını dəyişmə.
- Summary adətən mətnin bir hissəsinə aiddir, cavablar ardıcıldır.
**MCQ**
- Əvvəl sualı oxu, cavabı mətndə tap, sonra variantlara bax.
- Səhv variantlar: (1) mətndə var, amma sualın cavabı deyil, (2) çox qəti (*always, only*), (3) əksini deyir.
**Sentence endings**
- Qrammatik uyğunluq variantların yarısını atır.
- Mənası məntiqli olan yox, **mətndə olan** cümləni seç.` },
{ id: 's-w1', skill: 'writing', t: 'Task 1: 20 dəqiqədə band 7', body: `
**Quruluş (170-190 söz)**
1. **Giriş**: sualı parafraz et (1 cümlə). *The graph shows* > *The line graph compares the number of...*
2. **Overview**: 2 cümlə, ən böyük tendensiya, rəqəmsiz. **Overview yoxdursa, Task Achievement 5-dən yuxarı qalxmır.** *Overall, it is clear that...*
3. **Body 1** və **Body 2**: məlumatı qruplaşdır, müqayisə et, rəqəmlə dəstəklə.
**Vaxt**: 3 dəq təhlil, 14 dəq yazı, 3 dəq yoxlama.
**Tələlər**
- Səbəb izah etmə, fikir yazma. Yalnız gördüyünü.
- Hər rəqəmi sadalama. Ən yüksək, ən aşağı, ən çox dəyişən, kəsişən nöqtə.
- Zaman: keçmiş illər Past Simple, gələcək proqnoz *is expected to*, tarixsiz diaqram Present Simple.
- **Process**: passive, mərhələlərin sayı overview-da. **Map**: *was replaced by, was converted into, to the north of*.` },
{ id: 's-w2', skill: 'writing', t: 'Task 2: 40 dəqiqədə band 7', body: `
**Sual növünü tap** (səhv anlasan, Task Response 5 olur):
- **Opinion** (To what extent do you agree?): mövqe girişdə aydın olsun.
- **Discussion** (Discuss both views and give your opinion): hər iki tərəf + öz fikrin.
- **Advantages / disadvantages**: *outweigh* varsa, qərar ver.
- **Problem / solution**, **Two-part question**: HƏR iki hissəyə cavab.
**Quruluş (260-290 söz)**
1. Giriş: parafraz + mövqe (2 cümlə)
2. Body 1: topic sentence > izah > nümunə > nəticə
3. Body 2: eyni
4. Nəticə: mövqeni təkrar et, yeni fikir əlavə etmə
**Vaxt**: 5 dəq plan, 30 dəq yazı, 5 dəq yoxlama. Planı atma: Coherence balı buradan gəlir.` },
{ id: 's-w3', skill: 'writing', t: 'Writing: 6-dan 7-yə keçid', body: `
Examiner 4 meyarın hər birinə 25% verir:
- **Task Response**: sualın bütün hissələri, aydın mövqe, inkişaf etdirilmiş fikir. Bir abzasda 3 zəif fikir yox, 1 dərin fikir.
- **Coherence & Cohesion**: hər abzasda bir əsas fikir. Hər cümlə *Firstly, Moreover, Furthermore* ilə başlayırsa, bu band 6-dır. *This, such, these measures* ilə bağla.
- **Lexical Resource**: collocation dəqiqliyi. *make a crime* yox, *commit a crime*. Nadir söz axtarma, düzgün birləşmə axtar.
- **Grammar**: 7 üçün **səhvsiz cümlələr çoxluq təşkil etməlidir**. Artikl, cəm -s, üçüncü şəxs -s: bu üçü düzələndə bal qalxır.
**Tələlər**
- Əzbərlənmiş şablon (*In this day and age, every coin has two sides*): examiner tanıyır və nəzərə almır.
- 250-dən az söz: Task Response cərimələnir.
- *I think* hər cümlədə. Girişdə və nəticədə kifayətdir.
**Son 5 dəqiqə yoxlama siyahısı**: artikllər, -s, zamanlar, *because/because of*, vergüllər, təkrarlanan sözlər.` },
{ id: 's-s1', skill: 'speaking', t: 'Speaking: üç hissə', body: `
**Part 1 (4-5 dəq)**: şəxsi suallar. Cavab 2-4 cümlə: cavab + səbəb + detal. "Yes, I do" ilə bitirmə.
**Part 2 (1 dəq hazırlıq + 2 dəq danışıq)**: 1 dəqiqədə cümlə yox, **açar söz** yaz (6-8 söz). Quruluş: nə/kim > harada/nə vaxt > nə baş verdi > hisslərim və niyə. Əhvalat danış: keçmiş zamanlar üçün ən yaxşı fürsət. 2 dəqiqə tamam olana qədər dayanma, examiner özü saxlayacaq.
**Part 3 (4-5 dəq)**: ümumi, mücərrəd suallar. Özün yox, **insanlar** haqqında danış. Quruluş: fikir > səbəb > nümunə > əks tərəf. *It depends on..., Generally speaking..., That said...*` },
{ id: 's-s2', skill: 'speaking', t: 'Speaking: yüksək bal sirləri', body: `
Meyarlar: Fluency & Coherence, Lexical Resource, Grammar, Pronunciation, hər biri 25%.
- **Fluency sürət deyil**, uzun fasiləsiz axındır. Fikir axtaranda *Let me think, That's an interesting question, How can I put this* de, "ııı" yox.
- Səhv etdinsə, sakitcə düzəlt və davam et. Özünü düzəltmək normaldır.
- Fikrin həqiqiliyi qiymətləndirilmir. Bilmirsənsə, uydur.
- Sualı başa düşmədinsə soruş: *Sorry, could you rephrase that?* Bal itirmirsən.
- **Əzbər cavab bal aparır.** Examiner bunu tonundan bilir.
- **Pronunciation**: aksent problem deyil, aydınlıq vacibdir. Azərbaycanlılar üçün: **w** və **v** (west/vest), **th** (think/sink), qısa və uzun i (ship/sheep), sonda samit karlaşması (bag/back), söz vurğusu (deVElop, phoTOgraphy).
- Bir mövzu üzrə 2-3 təbii idiom kifayətdir. *It's raining cats and dogs* kimi köhnə idiomlardan qaç.` },
{ id: 's-v', skill: 'vocabulary', t: 'Lüğəti necə öyrənmək', body: `
- Tək söz yox, **birləşmə** öyrən: *decision* deyil, *make a difficult decision*.
- Gündə 15-20 yeni söz, hər gün təkrar. Bu saytda söz kartları 1, 3, 7, 16, 35 günlük fasilə ilə qayıdır.
- Hər yeni sözlə öz həyatından bir cümlə yaz.
- Söz ailəsi: *analyse, analysis, analytical*. Reading və Writing-də ikiqat qazanc.
- Kitab və testdə bilmədiyin sözə toxun, saxla. Kontekstdə rast gəldiyin söz quru siyahıdakından yaxşı yadda qalır.` },
{ id: 's-plan', skill: 'exam', t: '6.0-dan 7.0-7.5-ə: 12 həftəlik plan', body: `
**Həftə 1-4: baza**
- Hər gün: 1 qrammatika mövzusu (B1-B2), 15 söz, 20 dəq dinləmə.
- Həftədə 2 reading passage, 2 listening part, 2 esse, 3 speaking yazısı.
**Həftə 5-8: strategiya**
- Zəif nöqtələr səhifəsindəki ilk 3 sual növünü ayrıca işlə.
- Həftədə 1 tam Reading + 1 tam Listening, vaxtla.
- Hər esseni AI-ya yoxlat, düzəlişdən sonra **yenidən yaz**. Yenidən yazmaq yeni esse yazmaqdan faydalıdır.
**Həftə 9-11: imtahan rejimi**
- Həftədə 1 tam mock (Listening + Reading + Writing ardıcıl, fasiləsiz).
- Səhv dəftərindəki sualları təkrar et.
**Həftə 12**: yüngül təkrar, yuxu rejimi, imtahan saatında məşq.
Əsas qayda: test həll etmək yox, **səhvi təhlil etmək** balı qaldırır. 1 saat test = 1 saat təhlil.` }
];
