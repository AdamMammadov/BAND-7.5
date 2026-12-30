const pack = (id, az, en, txt) => ({ id, az, en, words: txt.trim().split('\n').map(l => { const [w, t, e] = l.split('|').map(x => x.trim()); return { w, az: t, ex: e }; }) });
export default [
pack('env', 'Ətraf mühit', 'Environment', `
carbon footprint|karbon izi|Flying less is the quickest way to reduce your carbon footprint.
renewable energy|bərpa olunan enerji|Many countries are investing heavily in renewable energy.
fossil fuels|qalıq yanacaqlar (neft, qaz, kömür)|We are still heavily dependent on fossil fuels.
tackle climate change|iqlim dəyişikliyi ilə mübarizə aparmaq|No single country can tackle climate change alone.
greenhouse gas emissions|istixana qazı emissiyaları|Greenhouse gas emissions must be cut by half.
endangered species|nəsli kəsilməkdə olan növlər|The leopard is an endangered species in the Caucasus.
natural habitat|təbii yaşayış mühiti|Roads destroy the natural habitat of many animals.
throwaway society|birdəfəlik istifadə cəmiyyəti|We live in a throwaway society.
single-use plastics|birdəfəlik plastiklər|Several cities have banned single-use plastics.
irreversible damage|geri dönməz ziyan|Mining has caused irreversible damage to the area.
environmentally friendly|ətraf mühitə zərərsiz|Cycling is cheap and environmentally friendly.
raise awareness of|haqqında məlumatlılığı artırmaq|The campaign raised awareness of water shortages.`),
pack('edu', 'Təhsil', 'Education', `
rote learning|əzbərçilik|Rote learning does not develop critical thinking.
critical thinking|tənqidi düşüncə|Universities should encourage critical thinking.
tuition fees|təhsil haqqı|Rising tuition fees discourage poorer students.
academic achievement|akademik uğur|Parental support affects academic achievement.
drop out of school|məktəbi yarımçıq qoymaq|Some teenagers drop out of school to find work.
compulsory education|icbari təhsil|Compulsory education ends at the age of sixteen.
vocational training|peşə təhsili|Vocational training leads directly to employment.
well-rounded individual|hərtərəfli inkişaf etmiş insan|Sport and music help create a well-rounded individual.
broaden your horizons|dünyagörüşünü genişləndirmək|Studying abroad broadens your horizons.
learn by heart|əzbərləmək|We had to learn poems by heart.
keep up with|ayaqlaşmaq|Weaker pupils cannot keep up with the class.
a steep learning curve|başlanğıcda çətin öyrənmə prosesi|The first month was a steep learning curve.`),
pack('tech', 'Texnologiya', 'Technology', `
cutting-edge technology|ən qabaqcıl texnologiya|The hospital uses cutting-edge technology.
artificial intelligence|süni intellekt|Artificial intelligence is changing the way we work.
digital divide|rəqəmsal uçurum|The digital divide separates rich and poor regions.
breach of privacy|şəxsi həyatın toxunulmazlığının pozulması|Selling user data is a breach of privacy.
become obsolete|köhnəlib yararsız olmaq|Many skills will become obsolete within a decade.
labour-saving device|əməyi yüngülləşdirən cihaz|The dishwasher is a popular labour-saving device.
overly reliant on|həddən artıq asılı|We have become overly reliant on our phones.
technological breakthrough|texnoloji sıçrayış|The battery was a technological breakthrough.
have access to|çıxışı olmaq|Not everyone has access to the internet.
a double-edged sword|ikitərəfli qılınc (həm xeyir, həm zərər)|Social media is a double-edged sword.
streamline a process|prosesi sadələşdirmək|Automation has streamlined the process.
cybercrime|kibercinayət|Cybercrime costs companies billions every year.`),
pack('health', 'Sağlamlıq', 'Health', `
sedentary lifestyle|oturaq həyat tərzi|A sedentary lifestyle increases the risk of heart disease.
balanced diet|balanslı qidalanma|A balanced diet includes plenty of vegetables.
life expectancy|gözlənilən ömür müddəti|Life expectancy has risen by ten years.
mental well-being|psixi rifah|Exercise improves mental well-being.
processed food|emal olunmuş qida|Processed food contains a lot of salt.
childhood obesity|uşaqlarda piylənmə|Childhood obesity is a growing concern.
preventive measures|profilaktik tədbirlər|Preventive measures are cheaper than treatment.
contagious disease|yoluxucu xəstəlik|Vaccines protect us from contagious diseases.
put a strain on|yük salmaq|An ageing population puts a strain on hospitals.
be prone to|meyilli olmaq|Smokers are prone to chest infections.
side effects|əlavə təsirlər|The drug has few side effects.
make a full recovery|tam sağalmaq|She made a full recovery after the operation.`),
pack('work', 'İş və karyera', 'Work', `
work-life balance|iş və şəxsi həyat balansı|Flexible hours improve work-life balance.
job satisfaction|işdən razılıq|Job satisfaction matters more than salary to me.
climb the career ladder|karyera pilləkənini qalxmaq|She climbed the career ladder quickly.
meet a deadline|vaxtında çatdırmaq|We worked all night to meet the deadline.
job security|iş yerinin etibarlılığı|Freelancers have little job security.
make ends meet|dolanışığı birtəhər təmin etmək|Many families struggle to make ends meet.
a heavy workload|ağır iş yükü|Doctors often have a heavy workload.
transferable skills|başqa sahədə də yararlı bacarıqlar|Teamwork is a transferable skill.
minimum wage|minimum əmək haqqı|The minimum wage rose last year.
work remotely|məsafədən işləmək|Half of the staff work remotely.
burn out|tükənmək, yanmaq (işdən)|Young teachers often burn out.
be self-employed|özünü məşğul etmək, sərbəst işləmək|My father has always been self-employed.`),
pack('city', 'Şəhər və nəqliyyat', 'Cities and transport', `
traffic congestion|nəqliyyat tıxacı|Traffic congestion costs the city millions.
rush hour|pik saat|Avoid the metro in the rush hour.
urban sprawl|şəhərin nəzarətsiz genişlənməsi|Urban sprawl has swallowed the farmland.
affordable housing|əlverişli qiymətli mənzil|There is a shortage of affordable housing.
cost of living|yaşayış xərcləri|The cost of living is lower in small towns.
public transport network|ictimai nəqliyyat şəbəkəsi|Vienna has an excellent public transport network.
pedestrian zone|piyada zonası|The centre was turned into a pedestrian zone.
commute to work|işə gedib-gəlmək|I commute to work by train.
densely populated|sıx məskunlaşmış|It is a densely populated area.
green spaces|yaşıllıq sahələri|Green spaces make cities healthier.
infrastructure|infrastruktur|The infrastructure cannot cope with the growth.
hustle and bustle|şəhər qaynarlığı|I miss the hustle and bustle of the city.`),
pack('society', 'Cəmiyyət', 'Society', `
ageing population|yaşlanan əhali|Japan has an ageing population.
gender equality|gender bərabərliyi|Gender equality has improved in recent decades.
social mobility|sosial mobillik|Education is the key to social mobility.
the gap between rich and poor|varlı ilə yoxsul arasındakı uçurum|The gap between rich and poor is widening.
a sense of community|icma hissi|Villages often have a strong sense of community.
peer pressure|yaşıdların təzyiqi|Teenagers smoke because of peer pressure.
cultural heritage|mədəni irs|Carpets are part of our cultural heritage.
nuclear family|nüvə ailə (valideyn və uşaqlar)|The nuclear family has replaced the extended one.
deeply rooted|dərin kök salmış|This tradition is deeply rooted in history.
standard of living|həyat səviyyəsi|The standard of living has improved.
social norms|sosial normalar|Social norms change from one generation to the next.
welfare state|sosial dövlət|The welfare state supports the unemployed.`),
pack('crime', 'Cinayət və qanun', 'Crime and law', `
commit a crime|cinayət törətmək|Most people who commit a crime are young men.
a deterrent|çəkindirici amil|Long sentences are not always a deterrent.
juvenile delinquency|yetkinlik yaşına çatmayanların hüquq pozuntuları|Sports clubs can reduce juvenile delinquency.
rehabilitation|islah, reabilitasiya|Prisons should focus on rehabilitation.
community service|ictimai iş|He was given fifty hours of community service.
law-abiding citizen|qanuna tabe olan vətəndaş|Cameras do not worry law-abiding citizens.
reoffend|təkrar cinayət törətmək|Half of ex-prisoners reoffend within two years.
petty crime|xırda cinayət|Tourists are often victims of petty crime.
root cause|əsas səbəb|Poverty is one of the root causes of crime.
impose a fine|cərimə tətbiq etmək|The council imposed a fine on the company.`),
pack('media', 'Media və reklam', 'Media and advertising', `
mass media|kütləvi informasiya vasitələri|The mass media shape public opinion.
misleading|yanıldıcı|Some adverts are deliberately misleading.
fake news|yalan xəbər|Fake news spreads faster than the truth.
biased|qərəzli|The report was clearly biased.
target audience|hədəf auditoriya|Children are the target audience.
impulse buying|düşünmədən alış-veriş|Sales encourage impulse buying.
go viral|sürətlə yayılmaq|The video went viral overnight.
a reliable source|etibarlı mənbə|Wikipedia is not always a reliable source.
brand loyalty|brendə sədaqət|Apple enjoys strong brand loyalty.
invade someone's privacy|kiminsə şəxsi həyatına müdaxilə etmək|Journalists should not invade people's privacy.`),
pack('travel', 'Səyahət və turizm', 'Travel and tourism', `
off the beaten track|turistlərin az getdiyi yer|We stayed in a village off the beaten track.
tourist attraction|turistik yer|The Maiden Tower is a major tourist attraction.
mass tourism|kütləvi turizm|Mass tourism has damaged the coast.
breathtaking scenery|nəfəskəsən mənzərə|Khinalig has breathtaking scenery.
local cuisine|yerli mətbəx|I always try the local cuisine.
package holiday|hazır tur paketi|A package holiday includes flights and hotel.
culture shock|mədəniyyət şoku|I had a culture shock when I moved to Japan.
soak up the atmosphere|ab-havanı hiss etmək|We sat in a café and soaked up the atmosphere.
seasonal work|mövsümi iş|Hotels mainly offer seasonal work.
get away from it all|hər şeydən uzaqlaşmaq|I go to the mountains to get away from it all.`),
pack('gov', 'Hökumət və iqtisadiyyat', 'Government and economy', `
allocate resources|resurs ayırmaq|Governments must allocate resources wisely.
public spending|dövlət xərcləri|Public spending on health has doubled.
taxpayers' money|vergi ödəyicilərinin pulu|Is this a good use of taxpayers' money?
economic growth|iqtisadi artım|Economic growth has slowed down.
introduce legislation|qanun tətbiq etmək|The government introduced legislation to protect workers.
subsidise|subsidiya vermək|The state subsidises public transport.
in the long run|uzunmüddətli perspektivdə|In the long run, this will save money.
take measures|tədbir görmək|Governments should take measures against pollution.
unemployment rate|işsizlik səviyyəsi|The unemployment rate fell to 5%.
a vicious circle|qapalı dairə|Poverty and poor health form a vicious circle.`),
pack('essay', 'Esse ifadələri', 'Essay language', `
play a crucial role in|həlledici rol oynamaq|Parents play a crucial role in education.
have a detrimental effect on|zərərli təsir göstərmək|Noise has a detrimental effect on sleep.
outweigh|üstün gəlmək, daha ağır gəlmək|The benefits outweigh the drawbacks.
a matter of debate|mübahisəli məsələ|Whether homework helps is a matter of debate.
to a large extent|böyük ölçüdə|I agree with this view to a large extent.
address the issue|məsələni həll etməyə yönəlmək|Schools must address the issue of bullying.
exacerbate|kəskinləşdirmək, pisləşdirmək|Building more roads may exacerbate the problem.
alleviate|yüngülləşdirmək|New hospitals would alleviate the pressure.
a compelling argument|inandırıcı arqument|There is a compelling argument for change.
stem from|qaynaqlanmaq|Many problems stem from poverty.
be attributed to|ilə izah olunmaq|The rise can be attributed to lower prices.
take into account|nəzərə almaq|We should take into account the cost.
strike a balance between|arasında balans tapmaq|We need to strike a balance between work and rest.
bear in mind|yadda saxlamaq|Bear in mind that not everyone can drive.`),
pack('idiom', 'Speaking üçün idiomlar', 'Natural speaking', `
once in a blue moon|çox nadir hallarda|I eat fast food once in a blue moon.
over the moon|sevincdən uçmaq|I was over the moon when I passed.
a piece of cake|çox asan iş|The test was a piece of cake.
be snowed under|işdən baş açmamaq|I'm snowed under with homework this week.
hit the books|dərsə oturmaq|I need to hit the books before the exam.
get on like a house on fire|əla yola getmək|My cousin and I get on like a house on fire.
it slipped my mind|yadımdan çıxdı|I meant to call you, but it slipped my mind.
cost an arm and a leg|od qiymətinə olmaq|The flat cost an arm and a leg.
be keen on|həvəskarı olmaq|I'm really keen on hiking.
now and then|arabir|I go to the theatre now and then.
as far as I'm concerned|mənə qalsa|As far as I'm concerned, books are better than films.
off the top of my head|dərhal ağlıma gələn|Off the top of my head, I can think of two reasons.`)
];
