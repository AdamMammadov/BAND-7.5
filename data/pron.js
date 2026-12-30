const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));

export const vowels = rows(`
iː|sheep, see, people|Dodaqları gülümsəyən kimi aç, uzun "ii" de.|Qısa ɪ ilə qarışdırma: sheep və ship fərqli sözlərdir.
ɪ|ship, big, women|Qısa və boş "i", azərbaycanca "ı" ilə "i" arasında.|"Biz" sözündəki kimi iti "i" deyil, daha yumşaqdır.
e|bed, said, many|"Beş" sözündəki "e" kimi, bir az açıq.|Said "seyd" yox, "sed" oxunur.
æ|cat, bad, travel|Azərbaycanca "ə" kimi, ağız geniş açılır.|Bu səsdə üstünlüyün var: "ə" səsi bizdə mövcuddur. E ilə əvəz etmə: bad, bed deyil.
ɑː|car, father, heart|Uzun, dərindən gələn "aa".|Britaniya tələffüzündə car sözündə "r" oxunmur.
ɒ|hot, shop, what|Qısa "o", dodaqlar az yumrulanır.|Amerika tələffüzündə "aa"ya yaxındır.
ɔː|door, law, thought|Uzun "oo", dodaqlar yumru.|Law sözünün sonuna "v" əlavə etmə.
ʊ|book, good, would|Qısa, boş "u".|Good sözünü "quud" kimi uzatma.
uː|food, blue, shoe|Uzun "uu", dodaqlar irəli.|Food uzun, foot qısadır.
ʌ|cup, love, money|Qısa "a", ağız yarımaçıq.|Money "moni" yox, "mani"dir.
ɜː|bird, work, learn|Uzun "öö"yə yaxın, amma dodaqlar yumrulanmır.|Work "vork" yox, "wöök" kimi səslənir.
ə|about, teacher, banana|Ən zəif səs (schwa): ağız boş, səs qısa.|İngilis dilində ən çox işlənən saitdir. Vurğusuz hecanı tam oxuma.
eɪ|day, great, eight|"ey".|Great "qriyt" yox, "qreyt"dir.
aɪ|my, high, buy|"ay".|Height sözü "hayt" oxunur, weight isə "weyt".
ɔɪ|boy, choice|"oy".|Çətinlik yaratmır.
aʊ|now, house, allow|"au".|Allow "əlou" yox, "əlau"dur.
əʊ|go, know, although|"öu": ə səsindən u-ya keçid.|Sadə "o" kimi demə: want və won't fərqlənməlidir.
ɪə|here, near, idea|"iə".|Son "r" Britaniya tələffüzündə oxunmur.
eə|chair, where, their|Uzun "eə".|There, their, they're eyni səslənir.
ʊə|tour, sure|"uə", bu gün çox vaxt ɔː kimi deyilir.|Sure = "şoo" kimi də eşidiləcək.`);

export const consonants = rows(`
θ|think, month, health|Dilin ucu dişlərin arasında, hava üfür, səs yoxdur.|"Sink" və ya "tink" demə. Güzgüdə dilinin ucu görünməlidir.
ð|this, mother, breathe|Eyni vəziyyət, amma səs telləri titrəyir.|"Dis" və ya "zis" yox. The sözü mətndə hər dəqiqə onlarla dəfə gəlir.
w|wine, work, quick|Dodaqları "u" deyən kimi yumru et, sonra aç. Dişlər toxunmur.|Ən tipik səhvimiz: west sözünü "vest" kimi demək.
v|vine, very, live|Üst dişlər alt dodağa toxunur.|Azərbaycanca "v" ilə eynidir.
ŋ|sing, thinking, long|Burundan gələn "n", dilin arxası damağa toxunur.|Sonda "q" demə: sing, singer sözlərində g eşidilmir.
r|red, right, sorry|Dil heç yerə toxunmur, geri çəkilir, dodaqlar bir az yumru.|Bizim titrək "r" kimi demə.
h|house, behind|Yumşaq nəfəs.|Hour, honest, heir sözlərində h oxunmur.
tʃ|cheap, watch, question|"ç".|Question "kvesçın" oxunur.
dʒ|job, age, bridge|"c".|Azərbaycanca "c" ilə eynidir.
ʃ|she, nation, machine|"ş".|-tion, -cian, -ssion hamısı "şın" oxunur.
ʒ|usually, vision, beige|"j".|Usually "yujuəli" oxunur.
j|yes, use, music|"y".|University "yu" ilə başlayır: a university.
s|sun, rice, looks|"s".|Sözün sonunda s və z fərqi mənanı dəyişir: price, prize.
z|zoo, easy, dogs|"z".|Dogs sonunda z eşidilir.
p|pen, happy|Hava ilə partlayan "p".|Vurğulu hecanın əvvəlində hava axını eşidilməlidir.
b|bad, job|"b".|Sözün sonunda da səsli qalır: cab, cap deyil.
t|ten, water|Dil üst dişlərin arxasında, hava ilə.|Amerika tələffüzündə water "vaɾər" kimi eşidilir.
d|day, bad|"d".|Sonda "t"yə çevirmə: bad, bat deyil.
k|key, school|"k", həmişə qalın.|Car, cat sözlərində k-nı yumşaltma.
ɡ|go, big|"q" (qalın).|Sonda "k"ya çevirmə: bag, back deyil.
f|fish, laugh|"f".|-gh bəzən f oxunur: enough, laugh, cough.
m|man, some|"m".|Çətinlik yaratmır.
n|no, sun|"n".|Çətinlik yaratmır.
l|leg, feel|Sözün əvvəlində açıq, sonunda qalın "l".|Feel, people sonunda dilin arxası qalxır.`);

const P = s => s.trim().split(/\s*;\s*/).map(p => p.split('/').map(x => x.trim()));
export const contrasts = [
['ɪ / iː', 'Qısa və uzun i. Uzun səsdə dodaqlar yana açılır.', P('ship/sheep; live/leave; fill/feel; bit/beat; sit/seat; hit/heat; chip/cheap; rich/reach; slip/sleep; still/steal; pitch/peach; mill/meal')],
['e / æ', 'bed və bad. æ səsi "ə" kimidir, ağız geniş açılır.', P('bed/bad; men/man; pen/pan; said/sad; guess/gas; send/sand; head/had; met/mat; bet/bat; lend/land; then/than')],
['æ / ʌ', 'cat və cut. ʌ qısa "a"dır.', P('cat/cut; hat/hut; cap/cup; ran/run; bag/bug; match/much; ankle/uncle; track/truck; lack/luck; rang/rung; fan/fun')],
['ɒ / ɔː', 'Qısa və uzun o.', P('shot/short; spot/sport; pot/port; cot/caught; not/nought; cod/cord; fox/forks; stock/stork')],
['ɒ / əʊ', 'not və note. İkincidə dodaqlar hərəkət edir.', P('not/note; want/won\'t; hop/hope; cost/coast; rod/road; got/goat; sock/soak; clock/cloak')],
['ʊ / uː', 'Qısa və uzun u.', P('full/fool; pull/pool; look/Luke; soot/suit; could/cooed; wood/wooed')],
['ʌ / ɑː', 'cut və cart. Uzunluq mənanı dəyişir.', P('cut/cart; duck/dark; hut/heart; much/March; bun/barn; come/calm; cup/carp')],
['ɜː / ɔː', 'work və walk. İmtahanda ən çox qarışan cüt.', P('work/walk; first/forced; bird/board; shirt/short; turn/torn; burn/born; word/ward; fur/four')],
['ɜː / e', 'bird və bed.', P('bird/bed; turn/ten; heard/head; work/wreck; burn/Ben; girl/gel; worst/west')],
['eɪ / e', 'late və let.', P('late/let; pain/pen; wait/wet; main/men; sale/sell; taste/test; paper/pepper; age/edge')],
['θ / s', 'think və sink. Dil dişlərin arasındadır.', P('think/sink; thick/sick; mouth/mouse; thing/sing; path/pass; worth/worse; thumb/sum; tenth/tense; faith/face; theme/seem')],
['θ / t', 'three və tree.', P('three/tree; thin/tin; thank/tank; both/boat; thought/taught; path/part; theme/team; tenth/tent')],
['ð / d', 'they və day.', P('they/day; then/den; those/doze; breathe/breed; there/dare; worthy/wordy; though/dough; loathe/load')],
['ð / z', 'breathe və breeze.', P('breathe/breeze; clothe/close; then/zen; teething/teasing; bathe/bays; writhe/rise')],
['v / w', 'vest və west. W üçün dişlər dodağa toxunmur.', P('vest/west; vine/wine; veil/whale; verse/worse; vet/wet; vary/wary; viper/wiper; vow/wow; veer/we\'re')],
['n / ŋ', 'thin və thing.', P('thin/thing; sun/sung; ran/rang; win/wing; ban/bang; kin/king; sin/sing; gone/gong')],
['p / b', 'Sonda səsli b saxlanılır.', P('cap/cab; rope/robe; pack/back; pear/bear; cup/cub; pride/bride; simple/symbol; tripe/tribe')],
['t / d', 'Sonda səsli d saxlanılır.', P('bat/bad; seat/seed; write/ride; wrote/road; coat/code; bet/bed; heart/hard; hurt/heard; sent/send; built/build')],
['k / ɡ', 'back və bag.', P('back/bag; pick/pig; dock/dog; lock/log; class/glass; coat/goat; card/guard; duck/dug')],
['s / z', 'price və prize.', P('price/prize; ice/eyes; rice/rise; place/plays; loose/lose; race/raise; peace/peas; bus/buzz; once/ones; niece/knees')],
['ʃ / tʃ', 'ship və chip.', P('ship/chip; shoes/choose; wash/watch; share/chair; sheep/cheap; cash/catch; dish/ditch; shop/chop')]
];

export const endings = {
ed: { t: '-ed sonluğu üç cür oxunur', exp: 'Əsas sait əlavə olunmur: **worked** bir hecadır, "vorkid" deyil. Yalnız t və d-dən sonra əlavə heca yaranır.', cols: [['/t/', 'Səssiz samitdən sonra: k, p, f, s, ş, ç'], ['/d/', 'Saitdən və səsli samitdən sonra'], ['/ɪd/', 't və d-dən sonra']],
w: [['worked', 0], ['stopped', 0], ['watched', 0], ['laughed', 0], ['finished', 0], ['missed', 0], ['hoped', 0], ['asked', 0], ['played', 1], ['lived', 1], ['opened', 1], ['called', 1], ['changed', 1], ['studied', 1], ['used', 1], ['travelled', 1], ['wanted', 2], ['needed', 2], ['decided', 2], ['visited', 2], ['started', 2], ['ended', 2], ['invited', 2], ['added', 2]] },
s: { t: '-s sonluğu üç cür oxunur', exp: 'Cəm, üçüncü şəxs və yiyəlik -s eyni qaydaya tabedir. IELTS Speaking-də -s səsini udmaq qrammatik səhv kimi eşidilir.', cols: [['/s/', 'p, t, k, f, θ-dən sonra'], ['/z/', 'Saitdən və səsli samitdən sonra'], ['/ɪz/', 's, z, ş, ç, c-dən sonra']],
w: [['books', 0], ['maps', 0], ['works', 0], ['months', 0], ['laughs', 0], ['cats', 0], ['dogs', 1], ['plays', 1], ['cities', 1], ['cars', 1], ['friends', 1], ['lives', 1], ['learns', 1], ['shoes', 1], ['watches', 2], ['changes', 2], ['buses', 2], ['prices', 2], ['washes', 2], ['places', 2], ['bridges', 2], ['exercises', 2]] }
};

/* capital letters show the stressed syllable */
export const stressRules = [
['-tion, -sion, -cian', 'Vurğu sonluqdan əvvəlki hecadadır.', 'eduCAtion, inforMAtion, deCIsion, muSIcian, popuLAtion, polLUtion'],
['-ic, -ical', 'Vurğu -ic-dən əvvəlki hecadadır.', 'ecoNOmic, scienTIfic, draMAtic, hisTOrical, acaDEmic, poLItical'],
['-ity, -ety', 'Vurğu -ity-dən əvvəlki hecadadır.', 'uniVERsity, opporTUnity, aBIlity, soCIety, creaTIvity, vaRIety'],
['-graphy, -logy, -cracy', 'Vurğu sondan üçüncü hecadadır.', 'phoTOgraphy, geOgraphy, biOlogy, techNOlogy, deMOcracy, psyCHOlogy'],
['İsim və fel cütləri', 'İsimdə birinci, feldə ikinci heca vurğulanır.', 'REcord (isim), reCORD (fel), PREsent (isim), preSENT (fel), INcrease (isim), inCREASE (fel), IMport (isim), imPORT (fel)'],
['Mürəkkəb isimlər', 'Birinci söz güclü deyilir.', 'BUS stop, CREdit card, SWIMming pool, DRIving licence, WEBsite, AIRport'],
['-ee, -eer, -ese', 'Vurğu sonluğun özündədir.', 'employEE, engiNEER, voluntEER, JapaNESE, traiNEE, caREER'],
['Prefikslər', 'un-, re-, in-, dis- vurğu almır.', 'unHAPpy, disAGREE, reTURN, inCORrect, imPOSsible, misTAKE']
].map(([t, exp, w]) => ({ t, exp, w: w.split(', ') }));

/* word | number of the stressed syllable | syllables */
export const stressQuiz = rows(`
ho-tel|2
com-for-ta-ble|1
veg-e-ta-ble|1
pho-to-graph|1
pho-to-gra-pher|2
pho-to-gra-phic|3
e-co-no-my|2
e-co-no-mic|3
de-ve-lop|2
de-ve-lop-ment|2
ad-ver-tise-ment|2
in-te-res-ting|1
u-ni-ver-si-ty|3
en-vi-ron-ment|2
de-mo-cra-cy|2
de-mo-cra-tic|3
po-li-tics|1
po-li-ti-cal|2
po-li-ti-cian|3
ne-ces-sa-ry|1
ca-reer|2
e-vent|2
pro-duct|1
pro-duce|2
cha-rac-ter|1
cha-rac-te-ris-tic|4
com-pe-ti-tion|3
com-pe-ti-tive|2
va-ri-e-ty|2
tech-no-lo-gy|2
tech-no-lo-gi-cal|3
ge-ne-ra-tion|3
a-gri-cul-ture|1
im-por-tant|2
o-ppor-tu-ni-ty|3
per-cent|2
su-per-mar-ket|1
ad-ven-ture|2
a-ca-de-mic|3
al-ter-na-tive|2
ce-re-mo-ny|1
in-dus-try|1
in-dus-tri-al|2
me-di-cine|1
mu-se-um|2
o-ri-gi-nal|2
phi-lo-so-phy|2
re-pre-sent|3
sci-en-ti-fic|3`).map(([w, n]) => ({ w: w.split('-'), n: +n - 1 }));

export const silent = rows(`
b|climb, comb, debt, doubt, lamb, thumb
c|muscle, scene, scissors
d|Wednesday, handsome, sandwich
g|sign, foreign, design, campaign
gh|night, though, daughter, weigh, thought
h|hour, honest, heir, rhythm, exhibition, vehicle
k|know, knee, knife, knowledge
l|half, talk, walk, could, salmon, calm
n|autumn, column
p|psychology, receipt, pneumonia
s|island, aisle
t|listen, castle, often, whistle, Christmas
u|guess, guitar, biscuit, build
w|write, wrong, answer, sword, whole, who`);

export const tricky = rows(`
although|ɔːlˈðəʊ|oolðöu
answer|ˈɑːnsə|aansə, w oxunmur
area|ˈeəriə|eəriə
bought|bɔːt|boot
busy|ˈbɪzi|bizi
career|kəˈrɪə|kəriə, vurğu sonda
chaos|ˈkeɪɒs|keyos
choir|ˈkwaɪə|kwayə
clothes|kləʊðz|klöuz, bir heca
colleague|ˈkɒliːɡ|koliiq
comfortable|ˈkʌmftəbl|kamftəbl, üç heca
cough|kɒf|kof
country|ˈkʌntri|kantri
crisis|ˈkraɪsɪs|krayzis yox, kraysis
debt|det|det
develop|dɪˈveləp|diveləp
determine|dɪˈtɜːmɪn|ditöömin
echo|ˈekəʊ|eköu
education|ˌedʒuˈkeɪʃn|ecukeyşn
effect|ɪˈfekt|ifekt
engine|ˈendʒɪn|encin
enough|ɪˈnʌf|inaf
environment|ɪnˈvaɪrənmənt|invayrənmənt
exhausted|ɪɡˈzɔːstɪd|iqzoostid
famous|ˈfeɪməs|feyməs
foreign|ˈfɒrən|forən
furniture|ˈfɜːnɪtʃə|föönıçə
government|ˈɡʌvənmənt|qavənmənt
height|haɪt|hayt
hotel|həʊˈtel|höutel, vurğu sonda
idea|aɪˈdɪə|aydiə
image|ˈɪmɪdʒ|imic
increase|ɪnˈkriːs|inkriis
interesting|ˈɪntrəstɪŋ|intrəstinq, üç heca
island|ˈaɪlənd|aylənd
journey|ˈdʒɜːni|cööni
knowledge|ˈnɒlɪdʒ|nolic
language|ˈlæŋɡwɪdʒ|ləngwic
leisure|ˈleʒə|lejə
library|ˈlaɪbrəri|laybrəri
listen|ˈlɪsn|lisn
machine|məˈʃiːn|məşiin
maintenance|ˈmeɪntənəns|meyntənəns
month|mʌnθ|manθ
mountain|ˈmaʊntən|mauntən
museum|mjuˈziːəm|myuziiəm
naive|naɪˈiːv|nayiiv
ocean|ˈəʊʃn|öuşn
opinion|əˈpɪnjən|əpinyən
people|ˈpiːpl|piipl
pleasure|ˈpleʒə|plejə
pollution|pəˈluːʃn|pəluuşn
precious|ˈpreʃəs|preşəs
private|ˈpraɪvət|prayvət
purpose|ˈpɜːpəs|pööpəs
question|ˈkwestʃən|kwesçən
queue|kjuː|kyuu
recipe|ˈresəpi|resəpi, üç heca
result|rɪˈzʌlt|rizalt
restaurant|ˈrestrɒnt|restront
schedule|ˈʃedjuːl|şedyuul (AmE skecul)
science|ˈsaɪəns|sayəns
society|səˈsaɪəti|səsayəti
southern|ˈsʌðən|saðən
stomach|ˈstʌmək|stamək
success|səkˈses|səkses
sword|sɔːd|sood
temperature|ˈtemprətʃə|tempriçə
theatre|ˈθɪətə|θiətə
thorough|ˈθʌrə|θarə
through|θruː|θruu
tourist|ˈtʊərɪst|tuərist
urban|ˈɜːbən|ööbən
usually|ˈjuːʒuəli|yuujuəli
vegetable|ˈvedʒtəbl|vectəbl, üç heca
vehicle|ˈviːəkl|viiəkl
village|ˈvɪlɪdʒ|vilic
Wednesday|ˈwenzdeɪ|wenzdey
weight|weɪt|weyt
women|ˈwɪmɪn|wimin
world|wɜːld|wööld`);

export const linking = [
{ t: 'Samit + sait birləşir', exp: 'Söz samitlə bitib növbəti söz saitlə başlayanda ikisi bir söz kimi deyilir. Dictation-da "an apple" "a napple" kimi eşidilir.', ex: [['an_hour_ago', 'an hour ago'], ['pick_it_up', 'pick it up'], ['most_of_us', 'most of us'], ['turn_off_all_of_it', 'turn off all of it'], ['an_old_friend_of_mine', 'an old friend of mine']] },
{ t: 'Sait + sait: araya y və ya w girir', exp: 'i, iː, eɪ, aɪ səslərindən sonra kiçik y, u və əʊ səslərindən sonra kiçik w eşidilir.', ex: [['she (y) is', 'she is'], ['my (y) uncle', 'my uncle'], ['go (w) out', 'go out'], ['do (w) it', 'do it'], ['I (y) agree', 'I agree']] },
{ t: 'Eyni samitlər bir dəfə deyilir', exp: 'İki eyni samit yanaşı gələndə bir uzun səs olur.', ex: [['big_garden', 'big garden'], ['last_time', 'last time'], ['with_this', 'with this'], ['some_milk', 'some milk']] },
{ t: 't və d itir', exp: 'İki samit arasında qalan t və d çox vaxt eşidilmir. Listening-də bunu bilmək vacibdir.', ex: [['nex(t) week', 'next week'], ['jus(t) now', 'just now'], ['an(d) then', 'and then'], ['firs(t) things firs(t)', 'first things first'], ['ol(d) man', 'old man']] },
{ t: 'Zəif formalar', exp: 'Kiçik sözlər (to, of, and, for, can, was) vurğusuzdur və schwa ilə deyilir. Onları güclü oxumaq nitqi robot kimi edir.', ex: [['a cup əv tea', 'a cup of tea'], ['fish ən chips', 'fish and chips'], ['I kən swim', 'I can swim'], ['It\'s fə you', "It's for you"], ['I want tə go', 'I want to go'], ['He wəz late', 'He was late'], ['bread ən butter', 'bread and butter']] },
{ t: 'Gündəlik birləşmələr', exp: 'Eşidəndə tanımalısan. Speaking-də təbii səslənir, Writing-də isə heç vaxt yazılmır.', ex: [['gonna', 'going to'], ['wanna', 'want to'], ['gotta', 'got to'], ['kinda', 'kind of'], ['d\'you', 'do you'], ['whaddaya', 'what do you'], ['should\'ve', 'should have']] }
];
export const intonation = [
{ t: 'Məlumat cümləsi: ton aşağı', exp: 'Cümlənin sonunda səs enir. Hər cümləni yuxarı bitirsən, əmin deyilmiş kimi səslənirsən.', ex: ['I live in a small town near the sea ↘', 'I have been learning English for six years ↘', 'It was the best trip of my life ↘'] },
{ t: 'Hə/yox sualı: ton yuxarı', exp: 'Do, are, can ilə başlayan suallarda sonda səs qalxır.', ex: ['Do you mean at school ↗', 'Could you repeat that, please ↗', 'Have you ever been there ↗'] },
{ t: 'Wh- sualı: ton aşağı', exp: 'What, where, why ilə başlayan suallarda səs adətən enir.', ex: ['Where do you live ↘', 'What does it mean ↘', 'How did you learn that ↘'] },
{ t: 'Sadalama: yuxarı, yuxarı, aşağı', exp: 'Siyahının hər bəndi yuxarı, sonuncusu aşağı tonla deyilir.', ex: ['I like tea ↗, coffee ↗ and juice ↘', 'We visited Rome ↗, Florence ↗ and Venice ↘'] },
{ t: 'Qarşılaşdırma: vurğunu dəyiş', exp: 'Fərqli olan sözü güclü de. Məna vurğudan asılıdır.', ex: ['I didn\'t say HE took it.', 'I didn\'t SAY he took it.', 'My BROTHER lives there, not my cousin.', 'It was cheap, but it wasn\'t GOOD.'] },
{ t: 'Fikir qrupları və pauza', exp: 'Uzun cümləni 3-6 sözlük qruplara böl. Pauza qrupların arasında olmalıdır, ortasında yox.', ex: ['When I was a child / we used to live / in a small flat / near the station.', 'The reason I enjoy it / is that it helps me / to forget about work.', 'If I had more time / I would definitely / learn to play the piano.'] },
{ t: 'Maraq göstərmək: geniş ton', exp: 'Monoton danışıq Pronunciation balını aşağı salır. Sifət və zərfləri ton ilə qaldır.', ex: ['It was abSOLutely aMAZing!', 'I was REALLY surprised.', 'That\'s a REALLY interesting question.'] }
];
