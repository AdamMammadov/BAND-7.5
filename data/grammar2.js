export default [
{ id: 'g19', lvl: 'B2', t: 'Artikl: dərin səviyyə', exp: `- **the** + unikal: the sun, the internet, the government, the environment
- **the** + sifət = qrup: **the elderly**, **the poor**, **the unemployed** (cəm fel ilə)
- **the** + of-lu birləşmə: **the** number **of** cars, **the** cost **of** living
- Ölkə: artiklsiz (Azerbaijan, Japan), amma **the** UK, **the** USA, **the** Netherlands
- Artiklsiz ümumi anlayış: education, crime, society, nature, technology, university (at university)
- **the number of** + tək fel, **a number of** + cəm fel`,
s: [['The number of tourists is rising.', 'Turistlərin sayı artır.'], ['A number of tourists were injured.', 'Bir neçə turist yaralandı.'], ['Society expects too much of the young.', 'Cəmiyyət gənclərdən çox şey gözləyir.']],
trap: '"The society", "the nature", "the technology" ümumi mənada səhvdir. "The education is important" yox, "Education is important".',
q: [['___ crime is a serious issue in big cities.', ['The', 'A', '-'], 2, 'Ümumi anlayış.'], ['The number of cars ___ doubled.', ['have', 'has', 'are'], 1, 'The number = tək.'], ['The government should support ___ elderly.', ['-', 'an', 'the'], 2, 'the + sifət = qrup.'], ['___ cost of living has risen.', ['A', 'The', '-'], 1, 'of ilə müəyyənləşir.'], ['A number of studies ___ shown this.', ['has', 'have', 'is'], 1, 'A number of = several, cəm.']] },
{ id: 'g20', lvl: 'B2', t: 'Third və mixed conditionals', exp: `- **3**: keçmişdə baş verməyib, peşmanlıq: If I **had known**, I **would have come**.
- **Mixed**: keçmiş səbəb, indiki nəticə: If I **had studied** medicine, I **would be** a doctor now.
- İnversiya (formal, band 8): **Had** I known, I would have come. **Should** you need help, call us. **Were** taxes to rise, ...`,
s: [['If the city had built a metro, traffic would be lighter today.', 'Şəhər metro tikmiş olsaydı, bu gün tıxac az olardı.']],
trap: '"If I would have known" çox yayılıb, amma imtahanda səhv sayılır.',
q: [['If we had left earlier, we ___ the train.', ['would catch', 'would have caught', 'caught'], 1, 'Type 3.'], ['If I ___ (take) that job, I would be rich now.', 'had taken', 'Mixed: keçmiş səbəb.'], ['___ I known, I would have helped.', ['If', 'Had', 'Have'], 1, 'İnversiya.'], ['She would have passed if she ___ (not make) that mistake.', "had not made|hadn't made", 'had not + V3.']] },
{ id: 'g21', lvl: 'B2', t: 'Past Perfect', exp: `**had + V3**: keçmişdəki iki hadisədən daha əvvəl olanı.
- When I arrived, the film **had** already **started**.
- **By 2015**, the figure **had reached** 60%. (Task 1 üçün çox yaxşı quruluş)
Ardıcıllıq onsuz da aydındırsa (before, after), Past Simple kifayətdir.`,
s: [['By the end of the period, sales had doubled.', 'Dövrün sonuna satışlar iki dəfə artmışdı.']],
trap: 'Hər keçmiş hadisəyə had yazma. Yalnız "keçmişdən də əvvəl" üçün.',
q: [['When we got there, they ___ (leave).', 'had left', 'Daha əvvəl baş verib.'], ['By 2010, the rate ___ to 70%.', ['rose', 'had risen', 'has risen'], 1, 'By + keçmiş vaxt.'], ['He was nervous because he ___ before.', ['never flew', 'had never flown', 'has never flown'], 1, 'Keçmişdən əvvəlki təcrübə.'], ['Yesterday I ___ up at seven.', ['had got', 'got', 'have got'], 1, 'Sadə keçmiş, ikinci hadisə yoxdur.']] },
{ id: 'g22', lvl: 'B2', t: 'Reported speech və reporting verbs', exp: `Zaman bir addım geri: "I **am** tired" > He said he **was** tired.
Sual: söz sırası adi cümlə kimi: She asked **where I lived**.
Güclü reporting fellər: **claim, argue, suggest, admit, deny, insist, point out, warn, recommend**
Task 2 üçün: **Some people argue that...**, **It is widely believed that...**, **Critics point out that...**`,
s: [['Critics argue that the policy has failed.', 'Tənqidçilər siyasətin uğursuz olduğunu iddia edir.']],
trap: '"He asked me where **did I live**" yox, "where **I lived**". "He said **me**" yox, "he **told** me".',
q: [['She asked me what ___.', ['did I want', 'I wanted', 'do I want'], 1, 'Dolayı sualda adi söz sırası.'], ['He ___ me that he was busy.', ['said', 'told', 'spoke'], 1, 'Tell + kimə.'], ['It is widely ___ that sugar is harmful.', ['believe', 'believed', 'believing'], 1, 'It is believed that.'], ['He denied ___ the money.', ['to take', 'taking', 'take'], 1, 'Deny + -ing.']] },
{ id: 'g23', lvl: 'B2', t: 'Subject-verb agreement: çətin hallar', exp: `- Uzun mübtədada əsas ismi tap: **The quality** of these products **is** poor.
- **Everyone, each, every, nobody** + tək fel
- **One of the** + cəm isim + tək fel: One of the main **reasons is**...
- **Neither A nor B**: fel yaxın olana uyğun
- **People, police** cəm; **news, economics, the USA** tək
- **The majority of people are**, **20% of the water is**`,
s: [['One of the most serious problems is unemployment.', 'Ən ciddi problemlərdən biri işsizlikdir.']],
trap: '"One of the reason" ikiqat səhvdir. Doğru: **one of the reasons is**. Task 2-də hər esse bu ifadəni işlədir.',
q: [['One of the main ___ pollution.', ['reason are', 'reasons is', 'reasons are'], 1, 'reasons (cəm) + is (one).'], ['The price of cars ___ increased.', ['have', 'has', 'are'], 1, 'Price təkdir.'], ['Everyone ___ the right to education.', ['have', 'has', 'are having'], 1, 'Everyone tək.'], ['The police ___ looking for him.', ['is', 'are', 'was'], 1, 'Police cəm.'], ['Each of the students ___ a laptop.', ['need', 'needs', 'are needing'], 1, 'Each tək.']] },
{ id: 'g24', lvl: 'B2', t: 'Trendləri təsvir etmək (Task 1)', exp: `Eyni fikri üç cür deməyi bacar:
- Fel + zərf: Sales **rose sharply**.
- Sifət + isim: There was **a sharp rise in** sales.
- Dövr mübtəda kimi: **The period saw** a sharp rise in sales.
Sözlər: increase, climb, grow, soar / decline, drop, plummet / fluctuate / level off, remain stable / peak at, hit a low of
Dərəcə: slightly, gradually, steadily, significantly, dramatically`,
s: [['After fluctuating for a decade, the figure levelled off at 40%.', 'On il dəyişkən qaldıqdan sonra rəqəm 40%-də sabitləşdi.']],
trap: '"The graph **increased**" yox: qrafik artmır, **the number of... / the figure for...** artır. "Raise" obyekt tələb edir, "rise" yox.',
q: [['The number of users ___ from 2 to 5 million.', ['raised', 'rose', 'was risen'], 1, 'Rise obyektsizdir.'], ['There was a ___ in prices.', ['steadily rise', 'steady rise', 'steady rose'], 1, 'Sifət + isim.'], ['The figure ___ at 60% after 2015.', ['levelled off', 'peaked off', 'levelled'], 0, 'Level off = sabitləşmək.'], ['Unemployment fell ___ (dramatic).', 'dramatically', 'Fel + zərf.'], ['The period ___ a sharp fall in exports.', ['saw', 'was', 'had been'], 0, 'The period saw/witnessed.']] },
{ id: 'g25', lvl: 'B2', t: 'Perfect Continuous', exp: `**have been + -ing**: keçmişdə başlayıb indiyə qədər davam edən proses, vurğu müddətdədir.
- I **have been learning** English for eight years.
- Nəticə (neçə dənə) varsa simple: I **have written** three essays.
- **had been + -ing** keçmişdə eyni məntiq.`,
s: [["You look tired. Have you been working?", 'Yorğun görünürsən. İşləyirdin?']],
trap: 'Hal felləri ilə olmur: "I have been knowing him" yox, "I have **known** him for years".',
q: [['I ___ for you for an hour!', ['wait', 'have been waiting', 'am waiting'], 1, 'Müddət + davam.'], ['She ___ (read) three books this month.', 'has read', 'Say var: simple perfect.'], ['How long ___ each other?', ['have you known', 'have you been knowing', 'do you know'], 0, 'Know continuous olmur.'], ['It ___ (rain) since morning.', 'has been raining', 'Since + davam edir.']] },
{ id: 'g26', lvl: 'B2', t: 'Keçmiş haqqında ehtimal: must have, might have', exp: `- **must have + V3**: əminəm ki olub
- **might / may / could have + V3**: ola bilər ki olub
- **can't have + V3**: mümkün deyil ki olub
- **should have + V3**: olmalı idi, amma olmadı (tənqid, peşmanlıq)`,
s: [['He must have forgotten.', 'Yəqin yadından çıxıb.'], ['The government should have acted earlier.', 'Hökumət daha tez hərəkət etməli idi.']],
trap: '"must **has**", "should **of**" yanlışdır: həmişə **have**.',
q: [["The ground is wet. It ___ rained.", ['must have', 'should have', "can't have"], 0, 'Güclü nəticə çıxarma.'], ['You ___ told me earlier! Now it is too late.', ['must have', 'should have', 'may have'], 1, 'Tənqid.'], ["She ___ have seen me; she was in another city.", ["can't", 'must', 'should'], 0, 'Mümkünsüzlük.'], ['They might have ___ (miss) the bus.', 'missed', 'V3.']] },
{ id: 'g27', lvl: 'C1', t: 'Inversion: vurğu üçün tərs söz sırası', exp: `İnkar və ya məhdudlaşdırıcı ifadə cümlənin əvvəlinə keçəndə köməkçi fel mübtədadan önə gəlir.
- **Not only does** it save money, **but it also** reduces waste.
- **Never before have** cities been so crowded.
- **Only by investing** in schools **can we** solve this.
- **Rarely / Seldom / Under no circumstances / No sooner ... than**
Bir essedə BİR dəfə işlət: band 7+ quruluşdur, çox olanda süni görünür.`,
s: [['Only then did they realise the danger.', 'Yalnız onda təhlükəni anladılar.']],
trap: 'Only by-dan sonra tərslik ikinci hissədədir: "Only by working together **can we** succeed".',
q: [['Not only ___ cheaper, but it is also faster.', ['it is', 'is it', 'does it'], 1, 'Köməkçi fel öndə.'], ['Never ___ such a beautiful place.', ['I have seen', 'have I seen', 'I saw'], 1, 'Never + have I.'], ['Only by changing our habits ___ protect nature.', ['we can', 'can we', 'we could'], 1, 'Əsas hissədə inversiya.'], ['Under no circumstances ___ children be left alone.', ['should', 'they should', 'to'], 0, 'should + mübtəda.']] },
{ id: 'g28', lvl: 'C1', t: 'Participle clauses: cümləni sıxlaşdırmaq', exp: `Eyni mübtədalı iki cümləni birləşdirir, yazını yetkin göstərir.
- **-ing** (aktiv): **Having** no car, he walked. Prices rose, **causing** protests.
- **V3** (passiv): **Built** in 1900, the house needs repairs.
- **Having + V3** (əvvəl bitmiş): **Having finished** the report, she went home.
Task 1: Sales rose by 10%, **reaching** a peak of 80 in 2015.`,
s: [['Compared with 2010, the figure is much lower.', '2010 ilə müqayisədə rəqəm xeyli aşağıdır.']],
trap: 'Mübtəda eyni olmalıdır: "Walking home, **the rain** started" səhvdir (yağış evə getmirdi). Doğru: "Walking home, **I** got wet".',
q: [['Exports fell sharply, ___ at 20 million.', ['bottom out', 'bottoming out', 'bottomed out'], 1, 'Nəticə: -ing.'], ['___ in the 12th century, the tower is a symbol of the city.', ['Building', 'Built', 'Having built'], 1, 'Passiv: V3.'], ['___ the film before, I knew the ending.', ['Having seen', 'Seeing', 'Seen'], 0, 'Əvvəl bitmiş: having + V3.'], ['Many people move to cities, ___ (hope) to find work.', 'hoping', 'Eyni mübtəda, aktiv.']] },
{ id: 'g29', lvl: 'C1', t: 'Nominalisation: akademik üslub', exp: `Feli və sifəti isimə çevirmək yazını akademik edir.
- people **consume** more > **consumption** has risen
- cities are **growing** > urban **growth**
- it is **important** > the **importance** of
- **This + isim** ilə bağlama: Many people moved to cities. **This migration** put pressure on housing.
Uzun cümləni sadələşdirir və Coherence balını artırır.`,
s: [['The introduction of a tax led to a reduction in sugar consumption.', 'Verginin tətbiqi şəkər istehlakının azalmasına səbəb oldu.']],
trap: 'Hər cümləni isimlə doldurma, oxunmaz olur. Bir abzasda 2-3 dəfə kifayətdir.',
q: [['The ___ (decide) to close the factory was unpopular.', 'decision', 'decide > decision.'], ['There has been a rapid ___ (develop) of technology.', 'development', 'develop > development.'], ['Emissions doubled. This ___ alarmed scientists.', ['increase', 'increasing', 'increased'], 0, 'This + isim.'], ['The ___ (fail) of the plan surprised nobody.', 'failure', 'fail > failure.'], ['The ___ (exist) of life on Mars is unproven.', 'existence', 'exist > existence.']] },
{ id: 'g30', lvl: 'C1', t: 'Hedging: ehtiyatlı danışmaq', exp: `Akademik ingiliscədə qəti ümumiləşdirmə zəif sayılır.
- Fellər: **tend to, seem to, appear to, may, might, can**
- Zərflər: **generally, largely, arguably, relatively, to some extent**
- Quruluş: **It is likely that**, **There is a tendency to**, **In many cases**, **the majority of** (all yerinə)`,
s: [['Children from large families tend to be more sociable.', 'Böyük ailədən olan uşaqlar adətən daha ünsiyyətcil olur.']],
trap: '"All people like..." Reading-də də açardır: mətndə **some / may**, sualda **all / always** varsa, cavab adətən FALSE və ya NOT GIVEN olur.',
q: [['Which is the most academic?', ['Everyone knows sugar is bad.', 'Sugar tends to have a negative effect on health.', 'Sugar is always awful.'], 1, 'Tends to: ehtiyatlı.'], ['It is ___ that prices will rise.', ['probably', 'likely', 'maybe'], 1, 'It is likely that.'], ['Young people tend ___ (spend) more time online.', 'to spend', 'Tend to + fel.'], ['This is, to some ___, true.', ['extent', 'level', 'amount'], 0, 'To some extent = müəyyən dərəcədə.']] },
{ id: 'g31', lvl: 'C1', t: 'Cleft sentences: vurğu', exp: `- **It is ... that**: **It is** education **that** changes lives.
- **What ... is**: **What** worries me most **is** the cost.
- **The reason why ... is that** (because yox!)
Speaking-də çox təbii səslənir: **What I like about it is...**, **The thing is...**`,
s: [["What I love about my city is the sea breeze.", 'Şəhərimdə ən sevdiyim dəniz mehidir.']],
trap: '"The reason is **because**" yox, "The reason is **that**".',
q: [['___ I need is more time.', ['That', 'What', 'Which'], 1, 'What-cleft.'], ['It was Edison ___ developed the light bulb commercially.', ['who', 'what', 'he'], 0, 'It was ... who/that.'], ['The reason why I moved is ___ I found a job.', ['because', 'that', 'so'], 1, 'The reason is that.'], ['It ___ the cost that stops most people.', ['is', 'are', 'has'], 0, 'It is ... that.']] },
{ id: 'g32', lvl: 'C1', t: 'Punctuation: vergül, nöqtəli vergül, iki nöqtə', exp: `- Giriş ifadəsindən sonra vergül: **In recent years,** ...
- Budaq cümlə əvvəldədirsə vergül: **If it rains, we** ... Sonda isə yox: We ... **if it rains**.
- **;** iki yaxın cümlə arasında: The plan was cheap; it was also quick.
- **:** izah və ya siyahı: There are two reasons: cost and time.
- **its** = onun, **it's** = it is
Səhv: "It was late, we left." (comma splice). Doğru: "It was late, **so** we left."`,
s: [['However, this approach has its drawbacks.', 'Lakin bu yanaşmanın öz çatışmazlıqları var.']],
trap: 'That-dan əvvəl vergül qoyma: "I think**,** that" bizim dildən gələn səhvdir.',
q: [['Which is correct?', ['I believe, that it is true.', 'I believe that it is true.', 'I believe that, it is true.'], 1, 'That-dan əvvəl vergül yox.'], ['The city is known for ___ parks.', ["it's", 'its', "its'"], 1, 'Yiyəlik: its.'], ['Which is correct?', ['It is cheap, however it is slow.', 'It is cheap; however, it is slow.', 'It is cheap however, it is slow.'], 1, '; however, və ya . However,'], ['Which is correct?', ['When I was young I, lived in Shaki.', 'When I was young, I lived in Shaki.', 'When, I was young I lived in Shaki.'], 1, 'Budaq cümlə əvvəldə: vergül.']] },
{ id: 'g33', lvl: 'C2', t: 'Subjunctive və formal quruluşlar', exp: `- **suggest, recommend, insist, demand, propose + that + sadə fel**: Experts recommend that he **take** (takes yox) a break.
- **It is essential / vital / crucial that** every child **have** access...
- **I wish / If only** + past: I wish I **had** more time.
- **It's (high) time** + past: It is high time governments **acted**.
- **would rather + past**: I'd rather you **didn't** smoke.`,
s: [['It is vital that the law be changed.', 'Qanunun dəyişdirilməsi həyati vacibdir.']],
trap: 'Britaniya variantında "should" da düzgündür: that he **should take**. Hər ikisi qəbul olunur.',
q: [['It is essential that every student ___ a mentor.', ['has got to', 'have', 'having'], 1, 'Subjunctive: sadə forma.'], ['It is high time we ___ (do) something.', 'did', "It's time + past."], ['I wish I ___ harder last year.', ['studied', 'had studied', 'study'], 1, 'Keçmiş peşmanlıq: had + V3.'], ['She insisted that he ___ (apologise).', 'apologise|apologize|should apologise|should apologize', 'Insist that + sadə forma.']] },
{ id: 'g34', lvl: 'C2', t: 'Ellipsis və substitution: təkrardan qaçmaq', exp: `- **do so**: They were asked to leave, and they **did so**.
- **the former / the latter**: birinci / ikinci
- **that / those** isimin yerinə: The climate of Baku is drier than **that** of Lankaran.
- **one / ones, such, the same, whether or not, if so, if not**
Reading-də bu sözlərin nəyi əvəz etdiyini tapmaq C1-C2 suallarının açarıdır.`,
s: [['Salaries in the north are higher than those in the south.', 'Şimalda maaşlar cənubdakılardan yüksəkdir.']],
trap: '"The population of China is bigger than **Japan**" məntiqi səhvdir: "than **that of** Japan".',
q: [['The cost of living in Oslo is higher than ___ in Baku.', ['this', 'that', 'those'], 1, 'Cost tək: that.'], ['Prices in 2020 were lower than ___ in 2022.', ['that', 'those', 'them'], 1, 'Prices cəm: those.'], ['Cats and dogs are popular; the ___ are easier to keep, as cats need less attention.', ['latter', 'former', 'last'], 1, 'Former = birinci (cats).'], ['He was told to resign, and he did ___.', ['it so', 'so', 'such'], 1, 'Do so.']] },
{ id: 'g35', lvl: 'C2', t: 'Mürəkkəb cümlə: band 8 nümunələri', exp: `Band 7+ üçün uzun cümlə yox, **səhvsiz mürəkkəb** cümlə lazımdır.
- Güzəşt + əsas fikir: **While** it may be true that ..., this **does not necessarily mean** that ...
- Səbəb zənciri: ..., **which in turn** leads to ...
- Şərtli arqument: **Provided that / As long as** the money is well spent, ...
- Müqayisə: **Whereas** older people ..., the young ...
- **No matter how / However** + sifət: **However** difficult it is, ...
Qayda: 1 mürəkkəb + 1 qısa cümlə. Qısa cümlə vurğu yaradır.`,
s: [['However attractive the idea may seem, it is unlikely to work.', 'Fikir nə qədər cəlbedici görünsə də, işləyəcəyi az ehtimaldır.']],
trap: '40 sözlük cümlədə bir səhv, iki aydın cümlədən pisdir. Şübhə varsa, böl.',
q: [['___ it may be cheaper, it is not safer.', ['While', 'Despite', 'However'], 0, 'While + cümlə.'], ['People eat badly, which ___ turn affects their health.', ['at', 'in', 'on'], 1, 'Which in turn.'], ['___ hard he tried, he could not sleep.', ['However', 'Although', 'Despite'], 0, 'However + zərf = nə qədər ... da.'], ['You can borrow it ___ that you return it.', ['provided', 'unless', 'as long'], 0, 'Provided that.']] }
];
