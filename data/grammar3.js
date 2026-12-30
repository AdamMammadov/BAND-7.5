export default [
{ id: 'g36', lvl: 'A1', t: 'Əvəzliklər: I, me, my, mine', exp: `Hər əvəzliyin dörd forması var: kim (I), kimi/kimə (me), kimin (my + isim), kiminki (mine, isimsiz).
- **he, him, his, his** və **she, her, her, hers**: cinsi qarışdırma
- **it, it, its**: apostrofsuz. **It's** = it is
- Ön sözdən sonra həmişə me, him, them gəlir: with **me**, for **them**`,
s: [['This bag is hers, not mine.', 'Bu çanta onunkudur, mənimki deyil.'], ['The dog hurt its leg.', 'İt ayağını zədələdi.'], ['Between you and me, it is boring.', 'Öz aramızdır, darıxdırıcıdır.']],
trap: 'Azərbaycan dilində "o" həm kişi, həm qadındır, ona görə Speaking-də "my sister... **he**" səhvi çox olur. Danışarkən adamı gözünün qabağına gətir.',
q: [['My mother works in a bank. ___ likes her job.', ['He', 'She', 'It'], 1, 'Mother = she.'], ['Can you help ___?', ['I', 'my', 'me'], 2, 'Feldən sonra obyekt forması: me.'], ['The company changed ___ name.', ['its', "it's", 'their is'], 0, "Yiyəlik its apostrofsuzdur."], ['This is not my phone, it is ___ (she).', 'hers', 'İsim yoxdur, ona görə hers.'], ['I went there with ___ (they).', 'them', 'With + obyekt forması.'], ['Is this umbrella ___?', ['your', 'yours', 'you'], 1, 'İsimsiz: yours.']] },
{ id: 'g37', lvl: 'A2', t: 'Sual qurmaq', exp: `İngiliscə sualda köməkçi fel mübtədadan **əvvəl** gəlir: sual sözü + do/does/did/is/can + mübtəda + fel.
- Where **do** you live? What **did** she say? How long **have** you been here?
- Kim/nə özü mübtədadırsa, köməkçi fel lazım deyil: Who **lives** here?
- Ön söz sonda qalır: Who are you waiting **for**?`,
s: [['How often do you go to the cinema?', 'Kinoya nə qədər tez-tez gedirsən?'], ['Who told you that?', 'Bunu sənə kim dedi?'], ['What is she looking at?', 'O nəyə baxır?']],
trap: '"Where you live?" yox, "Where **do** you live?". Azərbaycanca sual ton və ya -mı ilə yaranır, ingiliscə isə söz sırası dəyişir.',
q: [['Where ___ your parents live?', ['does', 'do', 'are'], 1, 'Parents = they: do.'], ['What time ___ the film start?', ['do', 'is', 'does'], 2, 'The film = it: does.'], ['Who ___ the window?', ['did break', 'broke', 'did broke'], 1, 'Who mübtədadır, did lazım deyil.'], ['___ you ever been to London?', 'Have', 'Təcrübə: Have you ever been.'], ['Who are you talking ___?', 'to|with|about', 'Ön söz sonda qalır.'], ['How long ___ it take to get there?', ['do', 'does', 'is'], 1, 'It: does it take.']] },
{ id: 'g38', lvl: 'A2', t: 'Söz sırası və tezlik zərfləri', exp: `İngilis cümləsinin sırası sabitdir: **kim + nə edir + nəyi + necə + harada + nə vaxt**.
- She speaks **English** well (fel ilə obyekt arasına söz girmir)
- always, often, never: əsas feldən **əvvəl**, to be-dən **sonra**
- Vaxt ifadəsi cümlənin əvvəlinə və ya sonuna gəlir`,
s: [['I met an old friend in the park yesterday.', 'Dünən parkda köhnə dostumla rastlaşdım.'], ['He is always tired on Mondays.', 'O, bazar ertəsi həmişə yorğun olur.'], ['We usually have dinner at eight.', 'Adətən səkkizdə şam edirik.']],
trap: '"I very like music" və "I like very much music" səhvdir. Düzü: "I like music **very much**".',
q: [['Hansı cümlə düzdür? ___', ['I like very much tea.', 'I like tea very much.', 'I very like tea.'], 1, 'Fel + obyekt + very much.'], ['She ___ late.', ['never is', 'is never', 'never'], 1, 'To be-dən sonra.'], ['We ___ eat out.', ['often', 'are often', 'often are'], 0, 'Əsas feldən əvvəl.'], ['He plays ___.', ['well the guitar', 'the guitar well', 'good the guitar'], 1, 'Obyekt fellə yanaşı qalır.'], ['I went ___.', ['last week to Ganja', 'to Ganja last week', 'in Ganja last week'], 1, 'Yer, sonra vaxt.'], ['They have ___ been abroad.', ['never', 'not never', 'ever not'], 0, 'Have + never + been.']] },
{ id: 'g39', lvl: 'A2', t: 'So, such, too, enough', exp: `Dərəcə bildirən sözlər.
- **so** + sifət: so cold. **such** + (a) + sifət + isim: such a cold day
- **too** + sifət: həddən artıq, problem var: too expensive
- sifət + **enough**, amma **enough** + isim: old enough, enough money
- so/such ... **that**: nəticə: It was so cold that we went home.`,
s: [['The bag is too heavy to carry.', 'Çanta daşımaq üçün həddən ağırdır.'], ['She is old enough to drive.', 'O, maşın sürəcək yaşdadır.'], ['It was such a good film that I saw it twice.', 'O qədər yaxşı film idi ki, iki dəfə baxdım.']],
trap: '"Too" mənfi məna verir. "The food was **too** delicious" yox, "**so** / **really** delicious".',
q: [['It was ___ a beautiful place.', ['so', 'such', 'too'], 1, 'Such + a + sifət + isim.'], ['The tea is ___ hot to drink.', ['too', 'so', 'enough'], 0, 'Too ... to: içmək olmur.'], ["He isn't tall ___ to play basketball.", 'enough', 'Sifət + enough.'], ['I was ___ tired that I fell asleep.', ['such', 'so', 'too'], 1, 'So + sifət + that.'], ["We don't have ___ time.", 'enough', 'Enough + isim.'], ['They are ___ friendly people!', ['so', 'such', 'too'], 1, 'Such + sifət + cəm isim.']] },
{ id: 'g40', lvl: 'B1', t: 'Used to, would, be used to', exp: `Üç oxşar quruluş, üç fərqli məna.
- **used to + fel**: keçmişdə olan, indi olmayan vərdiş və ya vəziyyət
- **would + fel**: keçmişdə təkrarlanan hərəkət (vəziyyət üçün yox)
- **be used to + -ing**: alışmış olmaq. **get used to + -ing**: alışmaq`,
s: [['I used to live in Sumgait.', 'Əvvəllər Sumqayıtda yaşayırdım (indi yox).'], ['Every summer we would visit my grandmother.', 'Hər yay nənəmgilə gedərdik.'], ['I am used to getting up early.', 'Tezdən durmağa alışmışam.']],
trap: '"I used to wake up early" (əvvəllər dururdum) və "I **am** used to **waking** up early" (alışmışam) tam fərqlidir. Speaking Part 1-də çox lazım olur.',
q: [['When I was a child, I ___ play in the street.', ['used to', 'am used to', 'use to'], 0, 'Keçmiş vərdiş.'], ['She is used to ___ in public.', ['speak', 'speaking', 'spoke'], 1, 'Be used to + -ing.'], ["Didn't you ___ have long hair?", ['used to', 'use to', 'using to'], 1, 'Didn\'t-dən sonra use to.'], ['It took me months to get used to ___ (drive) on the left.', 'driving', 'Get used to + -ing.'], ['We ___ own a dog.', ['would', 'used to', 'were used to'], 1, 'Own vəziyyətdir, would olmaz.'], ['My grandfather ___ tell us stories every evening.', ['would', 'is used to', 'uses to'], 0, 'Təkrarlanan keçmiş hərəkət.']] },
{ id: 'g41', lvl: 'B1', t: 'Miqdar: many, much, few, little, most of', exp: `Sayılan və sayılmayan isimlər fərqli sözlər tələb edir.
- many, few, a number of + **sayılan cəm**; much, little, an amount of + **sayılmayan**
- **a few / a little** = bir az var (müsbət); **few / little** = demək olar yoxdur (mənfi)
- **most people** (ümumi), **most of the** people here (konkret qrup)
- **the number of** ... **has** (tək), **a number of** ... **have** (cəm)`,
s: [['Few people know this.', 'Bunu demək olar heç kim bilmir.'], ['A few people came.', 'Bir neçə adam gəldi.'], ['The amount of waste has doubled.', 'Tullantının miqdarı iki dəfə artıb.']],
trap: '"The amount of people" yox, "the **number** of people". Task 1-də bu səhv birbaşa qrammatika balını azaldır.',
q: [['The ___ of tourists rose.', ['amount', 'number', 'quantity'], 1, 'Tourists sayılır.'], ['There is ___ information about it online.', ['many', 'few', 'little'], 2, 'Information sayılmır.'], ['___ people think that money is everything.', ['Most', 'Most of', 'The most'], 0, 'Ümumi: Most people.'], ['A number of students ___ complained.', ['has', 'have', 'is'], 1, 'A number of + cəm fel.'], ["I have ___ friends here, so I'm not lonely.", ['few', 'a few', 'little'], 1, 'Müsbət məna: a few.'], ['How ___ (much/many) luggage do you have?', 'much', 'Luggage sayılmır.']] },
{ id: 'g42', lvl: 'B1', t: 'Dolayı suallar', exp: `Nəzakətli və ya mürəkkəb sualın içində söz sırası **adi cümlə** kimidir, do/did itir.
- Where is the station? > Could you tell me where the station **is**?
- What does it mean? > I don't know what it **means**.
- Hə/yox sualı: **if / whether** ilə bağlanır`,
s: [['Do you know what time it starts?', 'Saat neçədə başladığını bilirsən?'], ["I'm not sure whether he will come.", 'Gəlib-gəlməyəcəyinə əmin deyiləm.'], ['The question is how we can solve this.', 'Məsələ bunu necə həll edə biləcəyimizdir.']],
trap: '"I don\'t know what **is** the reason" yox, "what the reason **is**". Task 2-də çox rast gəlinən səhvdir.',
q: [['Can you tell me where ___?', ['is the bank', 'the bank is', 'does the bank'], 1, 'Dolayı sualda adi sıra.'], ["I don't know what ___.", ['does he want', 'he wants', 'he want'], 1, 'Does itir, -s qayıdır.'], ['She asked me ___ I was married.', ['that', 'if', 'do'], 1, 'Hə/yox sualı: if.'], ['We must ask why this ___ (happen) so often today.', 'happens', 'This = it: happens.'], ['It is not clear how much ___.', ['did it cost', 'it cost', 'costed it'], 1, 'Adi söz sırası.'], ['The study examined ___ exercise improves memory.', ['whether', 'that', 'what'], 0, 'Whether: olub-olmadığını.']] },
{ id: 'g43', lvl: 'B1', t: 'Sifətlər: -ed və -ing, sıra', exp: `**-ing** səbəbi, **-ed** hissi bildirir.
- The film was **boring**. I was **bored**.
- interesting/interested, tiring/tired, confusing/confused, disappointing/disappointed
- Bir neçə sifət: **fikir, ölçü, yaş, rəng, mənşə, material**: a beautiful old Italian wooden table`,
s: [['The results were surprising.', 'Nəticələr təəccüblü idi.'], ['I was surprised by the results.', 'Nəticələrə təəccübləndim.'], ['She bought a small black leather bag.', 'Kiçik qara dəri çanta aldı.']],
trap: '"I am **boring**" desən, "mən darıxdırıcı adamam" deyirsən. Hiss üçün həmişə -ed: "I am **bored**".',
q: [["I'm really ___ in history.", ['interesting', 'interested', 'interest'], 1, 'Hiss: interested in.'], ['It was a ___ journey, twelve hours by bus.', ['tired', 'tiring', 'tire'], 1, 'Səfər yorucudur: tiring.'], ['The instructions were ___ (confuse).', 'confusing', 'Səbəb: confusing.'], ['We stayed in a ___ hotel.', ['old lovely', 'lovely old', 'lovely olded'], 1, 'Fikir, sonra yaş.'], ['He was ___ (disappoint) with his mark.', 'disappointed', 'Hiss: -ed.'], ['She has ___ eyes.', ['big brown', 'brown big', 'bigly brown'], 0, 'Ölçü, sonra rəng.']] },
{ id: 'g44', lvl: 'B1', t: 'Although, despite, however', exp: `Üçü də "baxmayaraq / lakin" deməkdir, amma qrammatikası fərqlidir.
- **although / even though** + mübtəda + fel
- **despite / in spite of** + isim və ya -ing
- **however**: yeni cümlə, sonra vergül: It is cheap. **However,** it is slow.
- **whereas / while**: iki faktı qarşılaşdırır`,
s: [['Although it was raining, we went out.', 'Yağış yağsa da çıxdıq.'], ['Despite the rain, we went out.', 'Yağışa baxmayaraq çıxdıq.'], ['Men preferred tea, whereas women preferred coffee.', 'Kişilər çaya, qadınlar isə qəhvəyə üstünlük verirdi.']],
trap: '"Although it was late, **but** we stayed" səhvdir: ya although, ya but. "Despite **of**" də yoxdur: despite və ya in spite of.',
q: [['___ the high price, people buy it.', ['Although', 'Despite', 'However'], 1, 'Arxasında isim var.'], ['___ he is rich, he is not happy.', ['Despite', 'Although', 'In spite'], 1, 'Mübtəda + fel.'], ['The city is crowded. ___, I love living there.', ['Although', 'However', 'Despite'], 1, 'Yeni cümlə + vergül.'], ['In spite ___ being ill, she worked.', 'of', 'In spite of.'], ['Despite ___ (be) tired, he finished the race.', 'being', 'Despite + -ing.'], ['Coal fell to 4%, ___ wind rose to 40%.', ['whereas', 'despite', 'however'], 0, 'Bir cümlədə qarşılaşdırma.']] },
{ id: 'g45', lvl: 'B1', t: 'Both, either, neither, not only', exp: `İki şey haqqında danışanda.
- **both** A **and** B + cəm fel; **either** A **or** B; **neither** A **nor** B
- neither artıq mənfidir: Neither answer **is** correct (isn't yox)
- **not only** ... **but also**: iki tərəfdə eyni quruluş olmalıdır`,
s: [['Both cities are expensive.', 'Hər iki şəhər bahadır.'], ['Neither of them speaks French.', 'Heç biri fransızca danışmır.'], ['It is not only cheap but also healthy.', 'Həm ucuz, həm də faydalıdır.']],
trap: '"Both of them don\'t agree" yox, "**Neither** of them agrees".',
q: [['___ of my parents smokes. They hate it.', ['Both', 'Neither', 'Either'], 1, 'İkisi də çəkmir.'], ['You can have ___ tea or coffee.', ['both', 'neither', 'either'], 2, 'Either ... or.'], ['Both my brother ___ my sister live abroad.', 'and', 'Both ... and.'], ['Neither the teacher ___ the pupils knew.', 'nor', 'Neither ... nor.'], ['Exercise is good not only for the body but ___ for the mind.', 'also', 'Not only ... but also.'], ['Both maps ___ the same area.', ['shows', 'show', 'showing'], 1, 'Both + cəm.']] },
{ id: 'g46', lvl: 'B2', t: 'Gələcək: future continuous, future perfect', exp: `Gələcəyin üç incə forması.
- **will be + -ing**: gələcəkdə müəyyən anda davam edən iş: This time tomorrow I **will be flying**.
- **will have + V3**: gələcək andan əvvəl bitmiş iş: By 2030 prices **will have doubled**.
- **is expected / predicted / likely to**: proqnoz. Task 1-də gələcək illər üçün ən yaxşı seçim`,
s: [['By June I will have finished the course.', 'İyuna qədər kursu bitirmiş olacağam.'], ['The population is expected to reach 11 million.', 'Əhalinin 11 milyona çatacağı gözlənilir.'], ["Don't call at nine, I'll be driving.", 'Doqquzda zəng etmə, maşın sürürəm.']],
trap: '"By 2040 the figure **will reach**" düzdür, amma "will **have reached**" daha dəqiqdir: o vaxta qədər artıq baş verib. **When / if / until**-dən sonra will işlənmir.',
q: [['By next year, I ___ my degree.', ['will finish', 'will have finished', 'finish'], 1, 'By + vaxt: future perfect.'], ['At this time tomorrow we ___ on the beach.', ['will lie', 'will be lying', 'will have lain'], 1, 'O anda davam edən iş.'], ['The figure is predicted ___ (rise) to 60%.', 'to rise', 'Is predicted + to + fel.'], ["I'll call you when I ___ home.", ['get', 'will get', 'got'], 0, 'When-dən sonra Present.'], ['By 2050 the number will have ___ (double).', 'doubled', 'Will have + V3.'], ['Prices are ___ to fall next year.', ['likely', 'probably', 'maybe'], 0, 'Be likely to.']] },
{ id: 'g47', lvl: 'B2', t: 'Fel və sifətdən sonra ön sözlər', exp: `Ön söz fellə birlikdə əzbərlənir, tərcümə ilə tapılmır.
- depend **on**, consist **of**, result **in** (nəticə), result **from** (səbəb), lead **to**
- responsible **for**, interested **in**, good **at**, aware **of**, similar **to**, different **from**
- an increase **in** sales, an increase **of** 5%, the reason **for**, the solution **to**, the effect **on**`,
s: [['It depends on the weather.', 'Havadan asılıdır.'], ['There was an increase in sales of 10%.', 'Satışlarda 10% artım oldu.'], ['Smoking has a bad effect on health.', 'Siqaret sağlamlığa pis təsir edir.']],
trap: '"Depend **from**", "discuss **about**", "influence **on** (fel)", "enter **to**" səhvdir: depend on, discuss sth, influence sth, enter sth.',
q: [['Success depends ___ hard work.', 'on|upon', 'Depend on.'], ['We discussed ___ the problem.', ['about', '-', 'on'], 1, 'Discuss ön sözsüzdür.'], ['There was a sharp rise ___ prices.', 'in', 'A rise in + nə artıb.'], ['Parents are responsible ___ their children.', 'for', 'Responsible for.'], ['The solution ___ this problem is simple.', ['of', 'to', 'for the'], 1, 'Solution to.'], ['The accident resulted ___ two deaths.', ['from', 'in', 'to'], 1, 'Nəticə: result in.']] },
{ id: 'g48', lvl: 'B2', t: 'Have something done', exp: `İşi özün yox, başqası sənin üçün görür: **have / get + nə + V3**.
- I cut my hair (özüm kəsdim). I **had my hair cut** (kəsdirdim).
- Hər zamanda olur: I'm having my car repaired. You should have your eyes tested.
- **get** daha danışıq tərzidir`,
s: [['We had the kitchen painted.', 'Mətbəxi rənglətdirdik.'], ['Where do you get your hair cut?', 'Saçını harada kəsdirirsən?'], ['She had her bag stolen.', 'Çantası oğurlandı.']],
trap: '"I cut my hair at the hairdresser\'s" yox, "I **had my hair cut**". Azərbaycanca -dır/-dir şəkilçisinin qarşılığı budur.',
q: [['I must have my passport ___ (renew).', 'renewed', 'Have + obyekt + V3.'], ['We ___ our house painted last summer.', ['had', 'have', 'did'], 0, 'Keçmiş: had.'], ['He is getting his computer ___.', ['repair', 'repairing', 'repaired'], 2, 'Get + obyekt + V3.'], ['You should ___ your eyes tested.', 'have|get', 'Have/get + obyekt + V3.'], ['She ___ at a famous salon.', ['had cut her hair', 'had her hair cut', 'had her hair cutting'], 1, 'Obyekt ortada gəlir.'], ['They had their car ___ (steal).', 'stolen', 'Pis hadisə üçün də işlənir.']] },
{ id: 'g49', lvl: 'B2', t: 'Wish, if only, it is time', exp: `Real olmayan arzu üçün fel **bir addım keçmişə** gedir.
- İndi haqqında: I wish I **had** more time (yoxdur)
- Keçmiş haqqında: I wish I **had studied** harder (oxumamışam)
- Şikayət, gələcək: I wish he **would** stop smoking
- **It's (high) time** + Past: It is high time governments **acted**.`,
s: [['I wish I could speak Italian.', 'Kaş italyanca danışa biləydim.'], ['If only I had known!', 'Kaş biləydim!'], ["It's time we left.", 'Getmək vaxtımızdır.']],
trap: '"I wish I **can**" yox, "I wish I **could**". Speaking Part 2-də bir dənə düzgün wish cümləsi grammar balına kömək edir.',
q: [['I wish I ___ taller.', ['am', 'were', 'will be'], 1, 'İndi üçün Past: were/was.'], ['I wish I ___ (not spend) so much yesterday.', "hadn't spent|had not spent", 'Keçmiş üçün Past Perfect.'], ['If only it ___ raining!', ['stops', 'would stop', 'will stop'], 1, 'Şikayət: would.'], ["It's high time we ___ (do) something.", 'did', "It's time + Past."], ['She wishes she ___ play the piano.', ['can', 'could', 'may'], 1, 'Wish + could.'], ['I wish you ___ me earlier.', ['told', 'had told', 'would tell'], 1, 'Keçmiş peşmanlıq.']] },
{ id: 'g50', lvl: 'B2', t: 'Müqayisə: dərin səviyyə (Task 1)', exp: `Rəqəmləri müqayisə etmək üçün hazır quruluşlar.
- **twice / three times as** many ... **as**: twice as many women as men
- **the** more ..., **the** more ...: The older people are, the less they sleep.
- **far / considerably / slightly** higher than (very higher yox)
- **that of / those of**: The figure for France was higher than **that** for Spain`,
s: [['Oil cost three times as much as gas.', 'Neft qazdan üç dəfə baha idi.'], ['The bigger the city, the higher the rent.', 'Şəhər nə qədər böyükdürsə, icarə o qədər bahadır.'], ['The rate was slightly lower than that of Italy.', 'Göstərici İtaliyadakından bir az aşağı idi.']],
trap: '"**More** higher" və "**very** higher" səhvdir: "**much / far / considerably** higher". "Two times **more**" əvəzinə "twice **as many as**".',
q: [['Sales were ___ higher in summer.', ['very', 'considerably', 'more'], 1, 'Müqayisədə considerably/much/far.'], ['Twice ___ many people came.', 'as', 'Twice as many as.'], ['The population of Baku is larger than ___ of Ganja.', ['this', 'that', 'the'], 1, 'Təkrar əvəzinə that of.'], ['The more you practise, ___ you become.', ['the better', 'better', 'the best'], 0, 'The more ..., the better.'], ['It is by ___ the most popular choice.', 'far', 'By far the most.'], ['Prices in Paris were higher than ___ in Rome.', ['that', 'those', 'them'], 1, 'Prices cəmdir: those.']] },
{ id: 'g51', lvl: 'B2', t: 'Xəritə və proses qrammatikası (Task 1)', exp: `Xəritədə dəyişiklik və prosesdə mərhələ əsasən **passive** ilə yazılır.
- Bitmiş dəyişiklik, indi görünür: The trees **have been cut down**
- Keçmiş iki tarix: The factory **was replaced by** a hotel
- Plan: A car park **will be built / is going to be built**
- Proses: the beans **are dried**, after which they **are packed**
- İnsansız dəyişiklik: The river **has become** wider; the town **has grown**`,
s: [['The farmland has been turned into a golf course.', 'Əkin sahəsi qolf meydançasına çevrilib.'], ['Once the clay has been dried, it is heated.', 'Gil qurudulandan sonra qızdırılır.'], ['The school was knocked down to make way for flats.', 'Məktəb mənzillərə yer açmaq üçün söküldü.']],
trap: 'Proses hər gün baş verir, ona görə **Present Simple Passive**: "the bottles **are** washed". "Were washed" yazsan, bir dəfə olmuş hadisə olur.',
q: [['First, the leaves ___ (pick) by hand.', 'are picked', 'Proses: Present Simple Passive.'], ['Since 1990 a new road ___.', ['was built', 'has been built', 'is built'], 1, 'Since + Present Perfect Passive.'], ['The cinema was replaced ___ a supermarket.', 'by|with', 'Replaced by/with.'], ['The mixture is heated, after ___ it is cooled.', 'which', 'After which: iki mərhələni bağlayır.'], ['In 1950 the village ___ no station.', ['has', 'had', 'has had'], 1, 'Bitmiş keçmiş.'], ['The factory was converted ___ flats.', ['to be', 'into', 'as'], 1, 'Converted into.']] },
{ id: 'g52', lvl: 'B2', t: 'Cümlə sərhədi: fragment və run-on', exp: `Band 7-də cümlələrin əksəriyyəti səhvsiz olmalıdır. Ən bahalı iki səhv:
- **Fragment**: yarımçıq cümlə. "Because it is expensive." tək qala bilməz, əsas cümləyə bağla
- **Run-on / comma splice**: iki tam cümlə yalnız vergüllə birləşib: "It is cheap, it is slow." səhvdir
- Həll: nöqtə, nöqtəli vergül, **and/but/so**, **because/although**, **which**`,
s: [['It is cheap, but it is slow.', 'Ucuzdur, amma yavaşdır.'], ['Many people move because they need work.', 'Çoxları işə görə köçür.'], ['It is expensive; therefore, few people buy it.', 'Bahadır, ona görə az adam alır.']],
trap: '"**For example**, big cities such as Tokyo." cümlə deyil, fel yoxdur. "For example, big cities such as Tokyo **are** crowded."',
q: [['Hansı düzdür? ___', ['It was late, we went home.', 'It was late, so we went home.', 'It was late so. We went home.'], 1, 'So ilə bağlanır.'], ['People use cars ___ buses are slow.', ['because', 'however', 'therefore'], 0, 'Səbəb bağlayıcısı.'], ['Hansı tam cümlədir? ___', ['Although it was cold.', 'Which was cold.', 'It was cold.'], 2, 'Yalnız bu müstəqildir.'], ['The city is noisy___ however, it is exciting.', [',', ';', ' '], 1, 'However-dən əvvəl nöqtə və ya nöqtəli vergül.'], ['Prices rose, ___ made people angry.', 'which', 'Bütün cümləyə aid which.'], ['Hansı düzdür? ___', ['Such as Paris and Rome.', 'For example, Paris is crowded.', 'For example Paris.'], 1, 'Fel olmalıdır.']] },
{ id: 'g53', lvl: 'B2', t: 'Söz yaradıcılığı', exp: `Reading boşluqlarında və Writing-də düzgün söz növü vacibdir.
- İsim: -tion, -ment, -ness, -ity, -ance: develop**ment**, happi**ness**, abil**ity**
- Sifət: -ful, -less, -ive, -able, -ous, -al: use**ful**, afford**able**
- Zərf: sifət + -ly: rapid**ly**. İstisna: fast, hard, well
- Əks məna: un-, in-, im-, dis-, ir-: **im**possible, **ir**responsible`,
s: [['a significant improvement', 'əhəmiyyətli yaxşılaşma'], ['improve significantly', 'əhəmiyyətli dərəcədə yaxşılaşmaq'], ['Homelessness is increasing.', 'Evsizlik artır.']],
trap: '"Prices increased **rapid**" yox, "**rapidly**". Feli zərf, ismi sifət təyin edir: rose **sharply**, a **sharp** rise.',
q: [['There was a ___ (sudden) drop.', 'sudden', 'İsimdən əvvəl sifət.'], ['Sales fell ___ (dramatic).', 'dramatically', 'Fel üçün zərf.'], ['The ___ (develop) of the city took years.', 'development', 'The + isim.'], ['It is ___ (possible) to know everything.', 'impossible', 'Məna mənfidir: im-.'], ['Few people can find ___ housing.', ['afford', 'affordable', 'affordably'], 1, 'İsimdən əvvəl sifət.'], ['She works very ___.', ['hardly', 'hard', 'hardness'], 1, 'Hardly = demək olar heç.']] },
{ id: 'g54', lvl: 'C1', t: 'Relative clauses: qabaqcıl', exp: `Cümlələri birləşdirib mürəkkəb quruluş göstərməyin ən təmiz yolu.
- **whose**: a man **whose** car was stolen
- **which** bütün cümləyə aid: He passed, **which** surprised everyone.
- ön söz + **which / whom**: the method **by which** it is made
- **most of whom, many of which**: The city has 40 parks, **many of which** are new.
- Vergülsüz: hansı olduğunu deyir. Vergüllü: əlavə məlumat (that olmaz)`,
s: [['He had two sons, both of whom became doctors.', 'İki oğlu var idi, ikisi də həkim oldu.'], ['The way in which people work has changed.', 'İnsanların iş tərzi dəyişib.'], ['She works from home, which saves time.', 'Evdən işləyir, bu da vaxta qənaət edir.']],
trap: '"He passed, **what** surprised me" və "people **which**" səhvdir. İnsan: who/whom. Bütün cümlə: which.',
q: [['The company, ___ was founded in 1990, has closed.', ['that', 'which', 'who'], 1, 'Vergüldən sonra which.'], ['She has three brothers, two of ___ live abroad.', 'whom', 'İnsan + of: whom.'], ['He is a writer ___ books are popular.', 'whose', 'Yiyəlik: whose.'], ['The situation in ___ they found themselves was serious.', 'which', 'In which.'], ['Prices doubled, ___ caused protests.', ['what', 'that', 'which'], 2, 'Bütün cümləyə aid.'], ['There are many shops, some of ___ are open all night.', 'which', 'Əşya + of: which.']] },
{ id: 'g55', lvl: 'C1', t: 'It is said that, is thought to', exp: `Ümumi fikri şəxssiz vermək üçün akademik passive.
- **It is** said / believed / argued / estimated **that** + cümlə
- Mübtəda + **is** said / thought / known **to** + fel
- Keçmiş hadisə: is believed **to have** + V3
- It is **often argued that**: Task 2 giriş cümləsi üçün təhlükəsiz seçim`,
s: [['It is estimated that 40% of food is wasted.', 'Qidanın 40%-nin israf olunduğu təxmin edilir.'], ['He is said to be very rich.', 'Deyirlər ki, çox varlıdır.'], ['The city is thought to have been founded in 500 BC.', 'Şəhərin e.ə. 500-də salındığı güman edilir.']],
trap: '"People say that..." cümləsini hər abzasda təkrarlama. "It is **widely believed** that", "It is **sometimes claimed** that" ilə dəyiş.',
q: [['It is ___ believed that sugar is harmful.', ['wide', 'widely', 'widen'], 1, 'Zərf: widely.'], ['She is thought ___ (live) in Spain now.', 'to live|to be living', 'Is thought + to.'], ['The painting is believed to ___ in 1650.', ['paint', 'have been painted', 'painted'], 1, 'Keçmiş + passive.'], ['It ___ often argued that exams are unfair.', 'is', 'It is argued that.'], ['He is known ___ generous.', ['to be', 'being', 'that he'], 0, 'Is known to be.'], ['It is estimated ___ two million people live there.', 'that', 'It is estimated that.']] },
{ id: 'g56', lvl: 'C1', t: 'Reference: this, these, such + isim', exp: `Coherence balı bağlayıcıların sayından yox, fikrin izlənməsindən asılıdır. **this/these/such + ümumi isim** əvvəlki cümləni yığıb davam etdirir.
- Prices doubled. **This increase** hurt poorer families.
- Many work at night. **Such people** need...
- Faydalı isimlər: trend, problem, view, approach, measure, difference, change, policy
- **the former / the latter**: iki şeydən birincisi / ikincisi`,
s: [['Some cities ban cars. This policy is controversial.', 'Bəzi şəhərlər maşını qadağan edir. Bu siyasət mübahisəlidir.'], ['Tea and coffee are both popular, but the latter is stronger.', 'Çay və qəhvə məşhurdur, amma sonuncu daha tünddür.']],
trap: 'Tək "This" bəzən qeyri-müəyyən olur: "**This** is bad." Nə pisdir? "**This lack of sleep** is harmful" dəqiqdir.',
q: [['Taxes were raised twice. ___ made people angry.', ['This measures', 'These measures', 'Such measure'], 1, 'Cəm: these measures.'], ['Many teenagers sleep too little. This ___ affects their marks.', ['problem', 'solution', 'advantage'], 0, 'Neqativ faktı yığır.'], ['We can walk or drive. The ___ is healthier.', ['latter', 'former', 'last'], 1, 'Birincisi: the former.'], ['___ views were common a century ago.', ['Such', 'Such a', 'This'], 0, 'Such + cəm.'], ['The number fell by half. This ___ (decline) surprised experts.', 'decline', 'This + isim.'], ['Some people never vote. ___ people should not complain.', 'Such|These', 'Such/these people.']] },
{ id: 'g57', lvl: 'C1', t: 'Paralel quruluş', exp: `Siyahının və cütlüyün üzvləri **eyni formada** olmalıdır.
- I like **reading**, **swimming** and **cooking** (to cook yox)
- It is **cheap**, **fast** and **reliable**
- not only **to save** money but also **to protect** nature
- Müqayisədə: **Living** in a city is more expensive than **living** in a village`,
s: [['The aim is to inform, to persuade and to entertain.', 'Məqsəd məlumat vermək, inandırmaq və əyləndirməkdir.'], ['He spoke clearly, slowly and confidently.', 'Aydın, yavaş və əminliklə danışdı.']],
trap: '"The government should build roads, **schools and to improve** hospitals" pozulmuş paralellikdir: "should build roads **and** schools and **improve** hospitals".',
q: [['She enjoys hiking, skiing and ___.', ['to cycle', 'cycling', 'cycle'], 1, 'Üçü də -ing.'], ['He was tired, hungry and ___.', ['thirst', 'thirsty', 'thirstily'], 1, 'Üçü də sifət.'], ['It is easier to give advice than ___ it.', ['following', 'to follow', 'follow'], 1, 'To give ... to follow.'], ['The job requires patience, skill and ___ (creative).', 'creativity', 'Üçü də isim.'], ['They promised to cut taxes and ___ (create) jobs.', 'create|to create', 'To cut ... (to) create.'], ['Learning a language is not only useful but also ___ (enjoy).', 'enjoyable', 'Sifət + sifət.']] },
{ id: 'g58', lvl: 'C1', t: 'It ilə başlayan cümlələr', exp: `Uzun mübtəda ingiliscə cümlənin sonuna atılır, yerinə **it** gəlir.
- **It is important that** children play outside
- **It is worth** visiting. **It is no use** complaining (-ing)
- **It takes** time **to** learn
- find / make / consider **it** + sifət + to: I find **it** hard to relax`,
s: [['It is clear that prices will rise.', 'Qiymətlərin artacağı aydındır.'], ['Technology makes it possible to work anywhere.', 'Texnologiya hər yerdə işləməyi mümkün edir.'], ['It is worth trying.', 'Yoxlamağa dəyər.']],
trap: '"Is important to sleep" və "I find hard to relax" səhvdir: **it** buraxılmır. Azərbaycan dilində mübtəda düşür, ingiliscə yox.',
q: [['___ is difficult to find a flat.', ['There', 'It', 'This'], 1, 'Formal mübtəda: it.'], ['The internet makes ___ easier to learn.', 'it', 'Make it + sifət + to.'], ['The museum is worth ___ (visit).', 'visiting', 'Worth + -ing.'], ['It is no use ___ about it.', ['to worry', 'worrying', 'worry'], 1, 'No use + -ing.'], ['I consider it necessary ___ the law.', ['changing', 'to change', 'change'], 1, 'It + sifət + to.'], ['It ___ me two hours to get there yesterday.', 'took', 'It takes ... to, keçmişdə took.']] },
{ id: 'g59', lvl: 'C1', t: 'Zərflərin yeri və rəy zərfləri', exp: `Bir zərf bütün cümlənin tonunu verə bilər.
- Cümlə əvvəlində, vergüllə: **Surprisingly, / Admittedly, / Clearly, / Unfortunately,**
- **only**: aid olduğu sözün yanında: Only he knew / He knew only one word
- **even**: hətta: Even children understand it
- **rather, fairly, quite, pretty**: Speaking üçün dərəcə sözləri`,
s: [['Admittedly, this solution is expensive.', 'Düzdür, bu həll bahadır.'], ['Interestingly, the figures were almost identical.', 'Maraqlıdır ki, rəqəmlər demək olar eyni idi.'], ['The service was pretty good.', 'Xidmət kifayət qədər yaxşı idi (danışıq).']],
trap: '"Pretty good" Speaking üçün gözəldir, Writing üçün yox: orada "**fairly** good" və ya "**relatively** high".',
q: [['___, the plan failed.', ['Unfortunate', 'Unfortunately', 'Unfortunely'], 1, 'Zərf: unfortunately.'], ['___ (Admit), it costs more.', 'Admittedly', 'Güzəşt zərfi.'], ['Writing üçün hansı uyğundur? Prices are ___ high.', ['pretty', 'relatively', 'kind of'], 1, 'Akademik üslub.'], ['The change was so clear that ___ a child would notice it.', ['only', 'even', 'just'], 1, 'Hətta: even.'], ['___ two students out of thirty passed.', ['Only', 'Even', 'Lonely'], 0, 'Cəmi: only.'], ['Not ___ (surprising), the richest area had the fastest internet.', 'surprisingly', 'Not surprisingly.']] },
{ id: 'g60', lvl: 'C2', t: 'Üslub: formal və danışıq dili', exp: `Writing və Speaking iki ayrı registrdir. Sözləri düzgün yerdə işlətmək Lexical Resource balını qaldırır.
- a lot of > **a great deal of / numerous**; get > **obtain, receive, become**; big > **considerable, major**
- kids > **children**; think > **argue, maintain**; bad > **harmful, damaging**
- Writing-də: qısaltma yox (don't > do not), **you** az, sual cümləsi az
- Speaking-də əksinə: çox formal dil süni səslənir`,
s: [['Speaking: I reckon it gets on people\'s nerves.', 'Məncə adamların əsəbinə toxunur.'], ['Writing: This is likely to cause irritation.', 'Bu, narazılığa səbəb ola bilər.']],
trap: 'Uzun söz həmişə yaxşı söz deyil. "Utilise" əvəzinə "use" band 9 essesində də yazılır. Əmin olmadığın sözü işlətmə.',
q: [['Writing: There is ___ evidence for this.', ['loads of', 'considerable', 'a ton of'], 1, 'Akademik: considerable.'], ['Writing: Parents ___ always agree.', ["don't", 'do not', 'ain\'t'], 1, 'Qısaltma yazılmır.'], ['Speaking: hansı təbiidir? ___', ['I am fond of the aforementioned film.', "I'm really into that film.", 'The film is considered enjoyable by me.'], 1, 'Danışıq dili.'], ['Writing: ___ should be protected from advertising.', ['Kids', 'Children', 'Little ones'], 1, 'Neytral formal söz.'], ['Writing: The results were ___ (bad > formal).', ['awful', 'disappointing', 'rubbish'], 1, 'Dəqiq və formal.'], ['Writing: This would ___ serious problems.', ['make', 'cause', 'do'], 1, 'Cause problems.']] }
];
