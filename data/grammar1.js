export default [
{ id: 'g01', lvl: 'A1', t: 'To be: am, is, are', exp: `Azərbaycan dilində "mən tələbəyəm" cümləsində fel görünmür, şəkilçi var. İngiliscə isə **am / is / are** mütləqdir.
- I **am**, he/she/it **is**, you/we/they **are**
- Sual: fel önə keçir: **Are** you ready?
- İnkar: **is not (isn't)**, **are not (aren't)**, I**'m not**`,
s: [['She is a doctor.', 'O, həkimdir.'], ['Are they from Baku?', 'Onlar Bakıdandır?'], ["I'm not tired.", 'Mən yorğun deyiləm.']],
trap: '"I student" yox, "I am **a** student". Peşədən əvvəl a/an unutma.',
q: [['My brother ___ at home.', ['am', 'is', 'are'], 1, 'My brother = he, ona görə is.'], ['___ you hungry?', ['Is', 'Am', 'Are'], 2, 'You ilə are.'], ['We ___ (not) late.', "aren't|are not", 'We + are + not.'], ['I ___ a student.', "am|'m", 'I ilə yalnız am.'], ['These books ___ expensive.', ['is', 'are', 'am'], 1, 'Books cəmdir.']] },
{ id: 'g02', lvl: 'A1', t: 'Present Simple', exp: `Vərdiş, fakt, cədvəl üçün işlənir.
- I/you/we/they **work**, he/she/it **works** (-s!)
- Sual: **Do** you work? **Does** she work? (does gələndə -s düşür)
- İnkar: I **don't** work, he **doesn't** work
- Zərflər: always, usually, often, sometimes, never felin əvvəlində gəlir: She **often reads**.`,
s: [['Water boils at 100 degrees.', 'Su 100 dərəcədə qaynayır.'], ['Does he live here?', 'O burada yaşayır?'], ["We don't eat meat.", 'Biz ət yemirik.']],
trap: 'IELTS yazılarında ən çox bal aparan xırda səhv: üçüncü şəxs -s. "The government **provide**" yox, "**provides**".',
q: [['She ___ (go) to work by bus.', 'goes', 'She + -es: goes.'], ['___ your parents speak English?', ['Does', 'Do', 'Are'], 1, 'Your parents = they, do.'], ["He doesn't ___ coffee.", ['likes', 'like', 'liking'], 1, "Doesn't-dən sonra fel sadə formadadır."], ['The graph ___ (show) sales in 2020.', 'shows', 'The graph = it, shows. Writing Task 1-in ilk cümləsidir.'], ['I ___ late for work.', ['am never', 'never am', 'never'], 0, 'To be felindən sonra gəlir: am never.']] },
{ id: 'g03', lvl: 'A1', t: 'A, an, the: başlanğıc', exp: `Azərbaycan dilində artikl yoxdur, ona görə bu mövzu bizim üçün ən çətinlərdəndir.
- **a / an**: tək, sayılan, ilk dəfə deyilən və ya "bir dənə": I bought **a** car.
- **an** sait SƏSdən əvvəl: **an** hour, **an** umbrella, amma **a** university (yu səsi)
- **the**: hansı olduğu məlumdur: **The** car is red.
- Artiklsiz: ümumi mənada cəm və sayılmayan: **Dogs** are friendly. **Water** is important.`,
s: [['I saw a film. The film was long.', 'Bir film gördüm. Film uzun idi.'], ['She is an engineer.', 'O, mühəndisdir.'], ['Children need love.', 'Uşaqlara sevgi lazımdır (ümumi).']],
trap: '"I have car" yox, "I have **a** car". Tək sayılan isim heç vaxt çılpaq qalmır: a, the, my, this kimi bir söz tələb edir.',
q: [['It takes ___ hour.', ['a', 'an', 'the'], 1, 'H oxunmur: an hour.'], ['She studies at ___ university in Ankara.', ['a', 'an', '-'], 0, 'University "yu" səsi ilə başlayır.'], ['___ water in this bottle is warm.', ['A', 'The', '-'], 1, 'Konkret: bu şüşədəki su.'], ['I like ___ music.', ['the', 'a', '-'], 2, 'Ümumi mənada musiqi.'], ['There is ___ dog in the garden. ___ dog is black.', ['a / The', 'the / A', '- / The'], 0, 'İlk dəfə a, ikinci dəfə the.']] },
{ id: 'g04', lvl: 'A1', t: 'There is / there are, some / any', exp: `Bir şeyin mövcudluğunu bildirmək üçün.
- **There is** + tək / sayılmayan, **There are** + cəm
- **some** müsbət cümlədə, **any** sual və inkarda
- Təklif və xahişdə some: Would you like **some** tea?`,
s: [['There is a park near my house.', 'Evimin yanında park var.'], ["There aren't any chairs.", 'Heç stul yoxdur.']],
trap: '"In my city have many parks" yox, "**There are** many parks in my city". "Var" sözünü have ilə tərcümə etmə.',
q: [['___ a problem with the internet.', ['There is', 'There are', 'It has'], 0, 'A problem təkdir.'], ["There isn't ___ milk.", ['some', 'any', 'a'], 1, 'İnkarda any.'], ['In my town ___ many museums.', ['have', 'there are', 'there is'], 1, 'Mövcudluq + cəm.'], ['Would you like ___ cake?', ['any', 'some', 'many'], 1, 'Təklifdə some.']] },
{ id: 'g05', lvl: 'A2', t: 'Past Simple', exp: `Keçmişdə bitmiş hadisə, vaxtı məlumdur: yesterday, last week, in 2019, two days ago.
- Müntəzəm: work**ed**. Qeyri-müntəzəm: go > **went**, buy > **bought**
- Sual: **Did** you go? İnkar: I **didn't** go (did gələndə fel sadə formaya qayıdır)
- To be: was / were`,
s: [['We moved here in 2015.', 'Bura 2015-də köçdük.'], ['Did you see him?', 'Onu gördün?'], ["She didn't call.", 'O, zəng etmədi.']],
trap: '"I didn\'t **went**" yox, "I didn\'t **go**". Writing Task 1-də keçmiş illərin qrafikini təsvir edirsənsə, Past Simple işlət.',
q: [['They ___ (buy) a new flat last year.', 'bought', 'buy > bought.'], ["I didn't ___ the answer.", ['knew', 'know', 'known'], 1, "Didn't + sadə forma."], ['Sales ___ (fall) in 2018.', 'fell', 'fall > fell. Task 1 üçün vacib fel.'], ['When ___ she arrive?', ['did', 'was', 'does'], 0, 'Keçmiş sual: did.'], ['We ___ at the cinema last night.', ['was', 'were', 'did'], 1, 'We + were.']] },
{ id: 'g06', lvl: 'A2', t: 'Present Continuous və Present Simple fərqi', exp: `**am/is/are + -ing**: indi baş verən, müvəqqəti və ya razılaşdırılmış gələcək plan.
- I **live** in Baku (daimi). I**'m living** with my aunt this month (müvəqqəti).
- I**'m meeting** Ali tomorrow (razılaşdırılıb).
- Hal bildirən fellər -ing almır: know, want, need, believe, like, understand, belong, own`,
s: [["Be quiet, the baby is sleeping.", 'Sakit ol, uşaq yatır.'], ['More people are working from home.', 'Daha çox insan evdən işləyir (dəyişən tendensiya).']],
trap: '"I am knowing", "I am agree" yanlışdır. **I know, I agree**. "I am agree" bizdə ən çox rast gəlinən səhvdir.',
q: [['I ___ with this opinion.', ['am agree', 'agree', 'am agreeing'], 1, 'Agree feldir, am lazım deyil.'], ['Look! It ___ (snow).', 'is snowing|\'s snowing', 'İndi baş verir.'], ['She ___ to buy a car.', ['is wanting', 'wants', 'want'], 1, 'Want hal felidir.'], ['Cities ___ (become) more crowded nowadays.', 'are becoming', 'Dəyişən tendensiya: continuous.'], ['We ___ dinner with friends tonight. It\'s arranged.', ['have', 'are having', 'had'], 1, 'Razılaşdırılmış plan.']] },
{ id: 'g07', lvl: 'A2', t: 'Sayılan və sayılmayan isimlər', exp: `- Sayılan: **many, a few, few, a number of**: many cars
- Sayılmayan: **much, a little, little, an amount of**: much water
- Hər ikisi: a lot of, some, plenty of, enough
Həmişə sayılmayan (cəm -s yoxdur!): **information, advice, knowledge, research, equipment, furniture, homework, news, traffic, pollution, accommodation, progress, luggage, money**`,
s: [['She gave me useful advice.', 'O mənə faydalı məsləhət verdi.'], ['a piece of information', 'bir məlumat'], ['Little research has been done.', 'Az araşdırma aparılıb.']],
trap: '"informations, advices, researches, knowledges, equipments" IELTS-də dərhal gözə çarpan səhvlərdir.',
q: [['We need more ___.', ['informations', 'information', 'an information'], 1, 'Sayılmayan.'], ['There are ___ cars in the centre.', ['too much', 'too many', 'a little'], 1, 'Cars sayılır.'], ['The news ___ good.', ['are', 'is', 'were'], 1, 'News tək sayılır.'], ['He gave me ___ advice.', ['an', 'some', 'many'], 1, 'Some advice və ya a piece of advice.'], ['A large ___ of water is wasted.', ['number', 'amount', 'many'], 1, 'Sayılmayanla amount.']] },
{ id: 'g08', lvl: 'A2', t: 'Müqayisə: comparatives, superlatives', exp: `- Qısa sifət: cheap > cheap**er** > **the** cheap**est**
- Uzun sifət: expensive > **more** expensive > **the most** expensive
- İstisna: good > better > best, bad > worse > worst, far > further
- Eynilik: **as ... as**, fərq: **not as ... as**
- Güc: **much / far / slightly / considerably** higher (very higher YANLIŞ)
- **The more** you read, **the better** you write.`,
s: [['Trains are far more comfortable than buses.', 'Qatar avtobusdan qat-qat rahatdır.'], ['Rent is twice as high as in 2010.', 'Kirayə 2010-dan iki dəfə yüksəkdir.']],
trap: '"more cheaper", "very higher", "the most cheapest" yanlışdır. Task 1-də "**considerably higher than**", "**twice as many as**" bal gətirir.',
q: [['Baku is ___ (big) than Ganja.', 'bigger', 'Qısa sifət, son samit ikiləşir.'], ['This is ___ exam I have ever taken.', ['the more difficult', 'the most difficult', 'most difficult'], 1, 'Üstünlük dərəcəsi + the.'], ['Prices were ___ higher in 2020.', ['very', 'much', 'more'], 1, 'Much/far/considerably + comparative.'], ['It is not as cold ___ yesterday.', ['than', 'as', 'like'], 1, 'As ... as.'], ['The earlier you start, ___ (good) your result will be.', 'the better', 'The + comparative, the + comparative.']] },
{ id: 'g09', lvl: 'A2', t: 'Gələcək: will, going to', exp: `- **will**: indi verilən qərar, proqnoz, vəd: I**'ll** help you. Prices **will rise**.
- **be going to**: əvvəlcədən niyyət və ya görünən sübut: I**'m going to** study abroad.
- IELTS yazısında yumşaq proqnoz: **is likely to**, **is expected to**, **may**, **is set to**`,
s: [['Demand is likely to increase.', 'Tələbin artması ehtimalı var.'], ["We're going to move in June.", 'İyunda köçməyi planlaşdırırıq.']],
trap: 'When, if, before, after, until-dən sonra will gəlmir: "When I **will** finish" yox, "When I **finish**".',
q: [["When she ___, I'll tell her.", ['will come', 'comes', 'came'], 1, 'Zaman budağında will olmaz.'], ['Look at those clouds. It ___ rain.', ['will', 'is going to', 'rains'], 1, 'Görünən sübut.'], ['The population is ___ to grow.', ['likely', 'probably', 'maybe'], 0, 'Is likely to + fel.'], ["The phone's ringing. I ___ it.", ["'ll answer", "'m going to answer", 'answer'], 0, 'Anlıq qərar.']] },
{ id: 'g10', lvl: 'A2', t: 'Ön sözlər: in, on, at', exp: `**Zaman**: **at** 6 o'clock, at night, at the weekend. **on** Monday, on 5 May. **in** May, in 2020, in the morning.
**Yer**: **at** the bus stop (nöqtə), **on** the wall (səth), **in** the room (içəri).
**Task 1 üçün**: an increase **of** 10% (nə qədər), an increase **in** prices (nədə), rose **by** 10% (fərq), rose **to** 50 (son nöqtə), peaked **at** 80, **from** 20 **to** 40, **between** 2010 **and** 2020`,
s: [['The figure rose by 5% to 35%.', 'Rəqəm 5% artaraq 35%-ə çatdı.'], ['There was a fall in sales of 200 units.', 'Satışda 200 vahid azalma oldu.']],
trap: '"rose 20 to 40" və ya "increase of prices" yox: rose **from** 20 **to** 40, increase **in** prices.',
q: [['The exam is ___ Saturday.', ['in', 'on', 'at'], 1, 'Gün ilə on.'], ['There was an increase ___ the number of students.', ['of', 'in', 'on'], 1, 'Nədə artım: in.'], ['Sales rose ___ 20%, from 100 to 120.', ['by', 'to', 'at'], 0, 'Fərq: by.'], ['The number peaked ___ 5,000 in 2015.', ['on', 'to', 'at'], 2, 'Peak at.'], ['I was born ___ 2004.', ['in', 'on', 'at'], 0, 'İl ilə in.']] },
{ id: 'g11', lvl: 'B1', t: 'Present Perfect və Past Simple', exp: `**have/has + V3**: keçmişlə indi arasında körpü.
- Nəticə indi var: I **have lost** my key.
- Təcrübə: **Have** you ever **been** to London?
- Hələ davam edir: for, since: I **have lived** here **for** ten years / **since** 2015.
- Dəqiq keçmiş vaxt varsa, YALNIZ Past Simple: I **saw** him **yesterday**.`,
s: [['The city has changed a lot since 2010.', 'Şəhər 2010-dan bəri çox dəyişib.'], ['She has just left.', 'O, indicə getdi.']],
trap: 'Azərbaycan dilində "10 ildir burada yaşayıram" indiki zamandır, ona görə "I live here for ten years" deyirik. Düzgün: "I **have lived / have been living** here for ten years".',
q: [['I ___ English for five years.', ['study', 'have studied', 'am studying'], 1, 'For + hələ davam edir.'], ['We ___ to Rome in 2019.', ['have been', 'went', 'have gone'], 1, 'Dəqiq vaxt: Past Simple.'], ['Technology ___ (change) our lives in recent years.', 'has changed', 'In recent years: Present Perfect. Task 2-də çox işlənir.'], ['She has worked here ___ 2018.', ['for', 'since', 'from'], 1, 'Başlanğıc nöqtə: since.'], ['___ you ever ___ (eat) sushi?', 'have eaten|have, eaten|have / eaten', 'Have you ever eaten.']] },
{ id: 'g12', lvl: 'B1', t: 'Past Continuous və Past Simple', exp: `**was/were + -ing**: keçmişdə müəyyən anda davam edən fon hərəkəti. **Past Simple**: onu kəsən qısa hadisə.
- I **was walking** home when it **started** to rain.
- **while** + continuous, **when** + simple
Speaking Part 2-də hekayə danışanda bu iki zamanın birlikdə işlənməsi Grammar balını qaldırır.`,
s: [['While I was waiting, I met an old friend.', 'Gözlədiyim zaman köhnə dostuma rast gəldim.']],
trap: 'Ardıcıl hadisələr üçün continuous yox, simple: I **got up**, **had** breakfast and **left**.',
q: [['She ___ (cook) when I arrived.', 'was cooking', 'Davam edən fon.'], ['While we were driving, we ___ an accident.', ['were seeing', 'saw', 'have seen'], 1, 'Kəsən hadisə.'], ['At 8 pm yesterday I ___ TV.', ['watched', 'was watching', 'have watched'], 1, 'Keçmişdə konkret an.'], ['He ___ (fall) and ___ (break) his arm.', 'fell broke|fell, broke|fell and broke|fell / broke', 'Ardıcıl hadisələr: simple.']] },
{ id: 'g13', lvl: 'B1', t: 'Şərt cümlələri: 0, 1, 2', exp: `- **0**: həmişə doğru: If you **heat** ice, it **melts**.
- **1**: real gələcək: If governments **invest** in transport, pollution **will fall**.
- **2**: xəyali, indi real deyil: If I **had** more time, I **would learn** Japanese. (If I **were** you...)
- **unless** = if not: Unless we act, the problem will get worse.`,
s: [['If public transport were free, more people would use it.', 'İctimai nəqliyyat pulsuz olsaydı, daha çox adam istifadə edərdi.']],
trap: 'If budağında will/would yoxdur: "If I **would have** money" yox, "If I **had** money". Task 2-də Type 2 işlədəndə examiner bunu qeyd edir.',
q: [['If taxes ___ lower, people would spend more.', ['are', 'were', 'would be'], 1, 'Type 2: were.'], ['If you ___ (study) every day, you will improve.', 'study', 'Type 1: if + present.'], ['___ we reduce waste, landfills will soon be full.', ['If', 'Unless', 'When'], 1, 'Unless = if not.'], ['I ___ abroad if I had the money.', ['will study', 'would study', 'studied'], 1, 'Type 2 nəticə: would.'], ['What would you do if you ___ (win) a million?', 'won', 'Type 2: past simple.']] },
{ id: 'g14', lvl: 'B1', t: 'Modal fellər', exp: `- Bacarıq: **can, could, be able to**
- Məcburiyyət: **must, have to**. Məsləhət: **should, ought to**
- Lazım deyil: **don't have to**. Qadağan: **mustn't** (fərq böyükdür!)
- Ehtimal: **may, might, could** (IELTS-də fikri yumşaltmaq üçün)
Modaldan sonra fel həmişə sadə formada, to olmadan: She **can swim**.`,
s: [['Governments should invest in education.', 'Hökumətlər təhsilə sərmayə qoymalıdır.'], ["You don't have to come.", 'Gəlməyə bilərsən (məcbur deyil).']],
trap: '"must to go", "can to do", "should to" yanlışdır. Task 2-də hər şeyi "must" ilə demə: **may, could, tend to** daha akademikdir.',
q: [['You ___ smoke here. It is forbidden.', ["don't have to", "mustn't", "needn't"], 1, 'Qadağa.'], ["It's free. You ___ pay.", ["mustn't", "don't have to", "can't"], 1, 'Ehtiyac yoxdur.'], ['Schools should ___ more sport.', ['to offer', 'offer', 'offering'], 1, 'Modal + sadə fel.'], ['This policy ___ lead to higher prices.', ['might', 'mights', 'might to'], 0, 'Yumşaq ehtimal.'], ['She ___ (can) read when she was four.', 'could', 'Keçmiş bacarıq.']] },
{ id: 'g15', lvl: 'B1', t: 'Gerund və infinitive: -ing və ya to', exp: `- **-ing** ilə: enjoy, avoid, finish, suggest, consider, keep, mind, practise, admit
- **to** ilə: want, decide, hope, plan, agree, refuse, manage, afford, tend, seem
- Ön sözdən sonra həmişə **-ing**: interested in **learning**, instead of **driving**, by **reducing**
- Cümlənin mübtədası: **Learning** a language takes time.
- Məna dəyişir: stop **smoking** (tərgitmək), stop **to smoke** (çəkmək üçün dayanmaq)`,
s: [['The problem can be solved by raising taxes.', 'Problem vergiləri artırmaqla həll oluna bilər.'], ['I look forward to meeting you.', 'Görüşməyi səbirsizliklə gözləyirəm.']],
trap: '"look forward **to meet**", "suggest **to do**", "for **improve**" yanlışdır. Məqsəd: **to improve** və ya **in order to improve**.',
q: [['He suggested ___ a taxi.', ['to take', 'taking', 'take'], 1, 'Suggest + -ing.'], ['They decided ___ (move).', 'to move', 'Decide + to.'], ['We can save energy by ___ (use) LED lamps.', 'using', 'By + -ing.'], ['I went to the library ___ books.', ['for borrow', 'to borrow', 'borrowing'], 1, 'Məqsəd: to + fel.'], ['Many people cannot afford ___ a house.', ['buying', 'buy', 'to buy'], 2, 'Afford + to.']] },
{ id: 'g16', lvl: 'B1', t: 'Relative clauses: who, which, that', exp: `İki cümləni birləşdirir, Writing-də "complex sentence" sayılır.
- İnsan: **who / that**, əşya: **which / that**, yer: **where**, aidlik: **whose**
- **Müəyyənedici** (vergülsüz): People **who live in cities** are often stressed.
- **Əlavə məlumat** (vergüllə, that OLMAZ): Baku, **which is on the Caspian**, is windy.
- Bütün cümləyə aid which: Prices rose, **which caused** protests.`,
s: [['Students whose parents read tend to read more.', 'Valideynləri oxuyan tələbələr daha çox oxuyur.']],
trap: 'Əvəzliyi təkrarlama: "The man who **he** works here" yanlışdır. Vergüldən sonra that yox, which.',
q: [['The company, ___ was founded in 1990, is growing.', ['that', 'which', 'who'], 1, 'Vergüllü əlavə: which.'], ['People ___ exercise live longer.', ['which', 'who', 'whose'], 1, 'İnsan: who.'], ['A city ___ traffic is heavy needs a metro.', ['which', 'whose', 'who'], 1, 'Şəhərin nəqliyyatı: whose.'], ['That is the school ___ I studied.', ['which', 'where', 'who'], 1, 'Yer: where.'], ['He failed the exam, ___ surprised everyone.', ['that', 'what', 'which'], 2, 'Bütün cümləyə aid: which.']] },
{ id: 'g17', lvl: 'B1', t: 'Passive: məchul növ', exp: `**be + V3**. Kim etdiyi vacib deyil və ya məlum deyil.
- Present: is made. Past: was made. Perfect: has been made. Modal: should be made. Continuous: is being made.
Task 1 Process (texnoloji proses) demək olar tamamilə passive ilə yazılır: The beans **are picked**, **dried** and then **roasted**.`,
s: [['More houses should be built.', 'Daha çox ev tikilməlidir.'], ['The bridge was opened in 1998.', 'Körpü 1998-də açılıb.']],
trap: 'Keçidsiz fellər passive olmur: "was happened", "was increased by itself", "are existed" yanlışdır. Düzgün: happened, increased, exist.',
q: [['English ___ (speak) all over the world.', 'is spoken', 'is + V3.'], ['The accident ___ yesterday.', ['was happened', 'happened', 'is happened'], 1, 'Happen passive olmur.'], ['Something must ___ (do).', 'be done', 'Modal + be + V3.'], ['The museum ___ since 2020.', ['is closed', 'has been closed', 'was closed'], 1, 'Since: perfect passive.'], ['First, the leaves ___ and dried.', ['are picked', 'pick', 'picked'], 0, 'Proses: present passive.']] },
{ id: 'g18', lvl: 'B1', t: 'Bağlayıcılar və cümlə qurma', exp: `- **and, but, so, or** (coordinating): vergüldən sonra: It was late, **so** we left.
- **because, although, while, if, when** (subordinating) + tam cümlə
- **because of, despite, in spite of, due to** + isim və ya -ing
- **However, Therefore, Moreover, For example** yeni cümlə başlayır, sonra vergül: It is cheap. **However,** it is slow.`,
s: [['Although it is expensive, many people buy it.', 'Baha olsa da, çoxları alır.'], ['Despite the rain, we went out.', 'Yağışa baxmayaraq çıxdıq.']],
trap: '"Although ..., **but** ..." yanlışdır: ikisindən biri. "Despite **of**" də yanlışdır. İki cümləni sadəcə vergüllə birləşdirmək (comma splice) də səhvdir.',
q: [['___ the high cost, people travel a lot.', ['Although', 'Despite', 'However'], 1, 'Arxasınca isim gəlir: despite.'], ['Although he was ill, ___ he went to work.', ['but', '-', 'however'], 1, 'Although varsa but olmaz.'], ['The test was hard. ___, most students passed.', ['Although', 'However', 'But that'], 1, 'Yeni cümlə: However,'], ['Flights were cancelled ___ the storm.', ['because', 'because of', 'so'], 1, 'Because of + isim.'], ['It is cheap, ___ it is not reliable.', ['but', 'however', 'despite'], 0, 'İki cümləni vergüllə: but.']] }
];
