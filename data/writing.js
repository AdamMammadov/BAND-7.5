export const task1 = [
{ id: 'w1a', kind: 'line', t: 'Internet, landline and mobile phone users', q: 'The line graph below shows the percentage of households with a landline telephone, a mobile phone and internet access in one country between 1995 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
data: { unit: '%', x: [1995, 2000, 2005, 2010, 2015, 2020], series: { 'Landline': [92, 93, 88, 74, 55, 38], 'Mobile phone': [8, 38, 72, 89, 94, 97], 'Internet access': [2, 21, 52, 73, 86, 93] } },
model: `The line graph compares the proportion of households in one country that had a landline, a mobile phone and access to the internet over a 25-year period from 1995 to 2020.

Overall, it is clear that landlines lost ground dramatically, whereas mobile phones and the internet went from being rare to being almost universal. By the end of the period, the landline, which had once been by far the most common of the three, was the least.

In 1995, over nine in ten households had a landline, compared with just 8% that owned a mobile phone and a mere 2% with internet access. The figure for landlines remained stable for five years, but then began to decline, slowly at first and more steeply after 2005, when it stood at 88%. By 2020, only 38% of homes still had one.

The other two technologies followed the opposite pattern. Mobile phone ownership soared to 72% in 2005 and overtook landlines before 2010, after which growth slowed as the figure approached 100%. Internet access rose at a similar pace, although it was consistently lower, reaching 52% in 2005 and 93% in 2020. As a result, the gap between the two, which had been 20 percentage points in 2005, had narrowed to just four by the end of the period.`,
notes: ['Overview ikinci abzasdadır və rəqəmsizdir.', '"Landlines lost ground", "overtook", "narrowed to": dəqiq trend sözləri.', 'Oxşar iki xətt bir abzasda qruplaşdırılıb, sadalama yoxdur.', '"when it stood at 88%", "after which": mürəkkəb cümlələr.'] },
{ id: 'w1b', kind: 'bar', t: 'Weekly hours spent on activities by age', q: 'The bar chart below shows the average number of hours per week that people in three age groups spent on four free-time activities in 2022. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
data: { unit: 'hours', x: ['Watching TV', 'Social media', 'Reading', 'Sport'], series: { '16-24': [7, 19, 3, 6], '25-54': [13, 9, 4, 4], '55+': [25, 4, 8, 3] } },
model: `The bar chart illustrates how many hours per week, on average, people of three different age groups devoted to four leisure activities in 2022.

Overall, screen-based activities took up far more time than reading or sport in every age group. However, there was a striking contrast between the generations: the youngest favoured social media, while the oldest preferred television.

People aged 55 and over watched television for 25 hours a week, which was almost twice as long as the middle group (13 hours) and more than three times as long as those aged 16 to 24 (7 hours). The pattern for social media was the exact opposite. Young people spent 19 hours on it, roughly double the figure for 25 to 54-year-olds, whereas the over-55s used it for a mere four hours.

Differences in the remaining activities were less marked. Reading became more popular with age, rising from three hours in the youngest group to eight in the oldest, who were the only ones to spend more time on it than on social media. Sport, by contrast, was the one activity apart from social media in which the young were most active, at six hours per week, compared with four and three hours for the older groups respectively.`,
notes: ['Yaş qrupları üzrə yox, fəaliyyətlər üzrə qruplaşdırma müqayisəni asanlaşdırır.', '"almost twice as long as", "roughly double": hesablanmış müqayisələr.', '"respectively" düzgün yerdə işlənib.'] },
{ id: 'w1c', kind: 'pie', t: 'Household water use in two countries', q: 'The pie charts below compare how water was used in households in two countries in 2021. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
data: { unit: '%', x: ['Bathroom', 'Toilet', 'Laundry', 'Kitchen', 'Garden'], series: { 'Country A': [34, 26, 13, 16, 11], 'Country B': [22, 14, 9, 12, 43] } } },
{ id: 'w1d', kind: 'table', t: 'International students in four cities', q: 'The table below gives information about international students in four cities in 2010 and 2020, and the average monthly rent they paid. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
data: { head: ['City', 'Students 2010', 'Students 2020', 'Rent 2010 (€)', 'Rent 2020 (€)'], rows: [['Lisbon', '6,200', '14,800', '240', '520'], ['Warsaw', '4,100', '13,500', '180', '330'], ['Vienna', '18,900', '24,300', '390', '480'], ['Dublin', '11,700', '19,600', '450', '870']] } },
{ id: 'w1e', kind: 'process', t: 'How paper is recycled', q: 'The diagram below shows the stages in the recycling of waste paper. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
data: { steps: ['Waste paper collected (homes, offices)', 'Sorted by hand; plastic and card removed', 'Transported to paper mill', 'Mixed with water and soap in large tank', 'Ink removed; pulp washed twice', 'Pulp spread on moving screen, water drains', 'Pressed by rollers and dried (130°C)', 'Rolled and cut', 'Sold to shops, then used and collected again'], loop: true },
model: `The diagram illustrates how used paper is turned into new paper, from its collection to its return to the shops.

Overall, it is a circular process consisting of nine stages. These can be divided into three main phases: gathering and sorting the waste, transforming it into pulp, and producing finished paper from that pulp.

In the first phase, waste paper is collected from homes and offices. It is then sorted by hand so that plastic and card can be removed, after which it is transported to a paper mill.

At the mill, the paper is placed in a large tank, where it is mixed with water and soap. Once the ink has been removed, the resulting pulp is washed twice. The clean pulp is subsequently spread over a moving screen, which allows the water to drain away.

In the final phase, the damp sheet is pressed by rollers and dried at a temperature of 130°C. The finished paper is rolled up, cut to size and sold in shops. Having been used, it can be collected once more, and the whole cycle begins again.`,
notes: ['Overview: mərhələlərin sayı və fazalar.', 'Demək olar bütün fellər passive: is collected, is sorted, is pressed.', 'Ardıcıllıq: then, after which, once, subsequently, in the final phase.', '"Having been used": participle clause.'] },
{ id: 'w1f', kind: 'map', t: 'The village of Seaton in 1980 and today', q: 'The maps below show the changes that have taken place in the village of Seaton since 1980. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', data: { map: 'seaton' } }
];
export const task2 = [
{ id: 'w2a', kind: 'Opinion', topic: 'edu', q: 'Some people believe that university education should be free for everyone, regardless of income. To what extent do you agree or disagree?',
model: `Whether the state should pay for higher education is a question that divides opinion in many countries. While I accept that free tuition has real advantages, I believe that support should be directed at those who need it rather than offered to everyone.

It is easy to see why the idea is attractive. A society benefits as a whole when talented people become doctors, engineers and teachers, and it is a waste if some of them never apply because they are afraid of debt. In countries such as Germany, where public universities charge almost nothing, students can choose a subject according to their abilities instead of its likely salary. In this sense, education is not only a private good but an investment that is repaid through taxes and innovation.

However, making university free for all is an expensive way of achieving this goal, and not a particularly fair one. Even where no fees are charged, students from wealthy families are far more likely to attend, because they have been to better schools. A builder who left school at sixteen would therefore be paying, through his taxes, for the degree of a lawyer's son who could easily have afforded it. The same money would do more good if it were spent on grants for poorer students, whose main problem is often not tuition at all but the cost of rent and food, and on improving the schools that they come from.

In conclusion, although nobody should be prevented from studying by a lack of money, this does not mean that nobody should pay. A system in which those who can afford it contribute, and those who cannot are fully supported, seems to me both fairer and more realistic.`,
notes: ['Mövqe girişdə aydındır və nəticədə təkrar olunur: "support should be directed at those who need it".', 'Hər abzasda bir əsas fikir, konkret nümunə ilə (Germany, builder).', 'Bağlama "Firstly/Secondly"siz: this goal, the same money, in this sense.', 'Collocation: a private good, repaid through taxes, prevented from studying.', 'Güzəşt quruluşu: While I accept that..., although nobody should..., this does not mean that...'] },
{ id: 'w2b', kind: 'Discussion', topic: 'work', q: 'Some people think that it is better to work for one company for a whole career, while others think it is better to change jobs frequently. Discuss both these views and give your own opinion.',
model: `A generation ago, many people expected to retire from the company they had joined after school. Today, moving from job to job is common, and opinions differ as to which path is wiser. In my view, regular change is beneficial early in a career, but becomes less so with time.

Those who prefer to stay with one employer point above all to security. Long service is usually rewarded with a higher salary, a better pension and a certain degree of protection when a company has to reduce its staff. There is also a less visible advantage. Someone who has worked in the same place for fifteen years knows how things really get done and whom to ask, and this kind of knowledge can make work both easier and more satisfying.

On the other hand, supporters of frequent change argue that loyalty is no longer a safe strategy. Whole industries can disappear within a decade, and an employee who has only ever learned the methods of a single firm may struggle to find another position. Changing jobs, by contrast, exposes people to new tools, colleagues and ways of thinking. It is also, in many fields, the quickest route to a pay rise, since companies tend to offer more to newcomers than to the staff they already have.

Personally, I believe that both sides are right, but about different stages of life. In their twenties, people are still discovering what they are good at, and trying several workplaces is the best way to find out. Once they have found a job that suits them, however, the benefits of staying, and of being trusted, begin to outweigh the excitement of starting again.

In conclusion, neither approach is superior in itself. What matters is that people move while they are still learning and settle when they have something to build.`,
notes: ['Discussion essesi: hər tərəfə bir abzas, öz fikrin ayrıca abzasda.', 'Fikir girişdə də verilib: Task Response üçün vacibdir.', '"less visible advantage", "loyalty is no longer a safe strategy": dəqiq, amma sadə sözlər.', 'Hedging: tend to, may struggle, a certain degree of.'] },
{ id: 'w2c', kind: 'Problem / solution', topic: 'city', q: 'In many cities, traffic congestion is becoming worse every year. What are the causes of this problem, and what measures could be taken to solve it?',
model: `Anyone who has tried to cross a large city at six in the evening knows how serious congestion has become. This essay will argue that the main causes are the way cities have grown and the low price of driving, and that the solution lies in giving people a genuine alternative to the car.

The first cause is a matter of planning. As housing in city centres has become unaffordable, families have moved to distant suburbs, while most offices, schools and hospitals have stayed where they were. As a result, thousands of people have to make the same journey at the same time. The second cause is that driving feels cheaper than it really is. Once somebody has bought a car, each additional trip costs little more than the fuel, and the delay that they cause to other drivers does not appear on any bill.

Building new roads is the response that politicians usually prefer, but it rarely works for long, because wider roads simply attract more traffic. A more effective approach would be to invest in public transport that is fast and reliable, for example by reserving lanes for buses, so that passengers can move while drivers wait. Charging motorists to enter the centre at busy times can help as well. When London and Stockholm introduced such charges, the number of cars entering the zone fell noticeably, and the income could be used to improve buses and trains. In the longer term, cities should allow homes, shops and offices to be built closer together, which would make many journeys unnecessary.

In short, congestion is the result of forcing people to travel far and making it easy for them to do so by car. It can be reduced only if both of these conditions are changed.`,
notes: ['Sualın iki hissəsi var: causes və measures. Hər ikisinə ayrıca abzas.', 'Səbəb-nəticə zənciri: As housing has become..., As a result...', 'Konkret nümunə: London, Stockholm.', 'Nəticə yeni fikir vermir, iki səbəbi bir cümlədə birləşdirir.'] },
{ id: 'w2d', kind: 'Advantages / disadvantages', topic: 'tech', q: 'More and more people are using artificial intelligence tools to study and work. Do the advantages of this development outweigh the disadvantages?' },
{ id: 'w2e', kind: 'Two-part question', topic: 'society', q: 'In some countries, young people are choosing to have children later in life. What are the reasons for this? Is it a positive or negative development?' },
{ id: 'w2f', kind: 'Opinion', topic: 'env', q: 'Individuals can do little to protect the environment; only governments and large companies can make a real difference. To what extent do you agree or disagree?' },
{ id: 'w2g', kind: 'Discussion', topic: 'crime', q: 'Some people believe that the best way to reduce crime is to give longer prison sentences. Others think there are better alternative ways of reducing crime. Discuss both views and give your opinion.' },
{ id: 'w2h', kind: 'Opinion', topic: 'health', q: 'Governments should tax unhealthy food in order to encourage people to eat better. To what extent do you agree or disagree?' },
{ id: 'w2i', kind: 'Problem / solution', topic: 'health', q: 'In many countries, people are becoming less physically active. What problems does this cause, and how can people be encouraged to be more active?' },
{ id: 'w2j', kind: 'Advantages / disadvantages', topic: 'travel', q: 'Tourism brings money to many regions, but it also causes problems for local people. Do the advantages of tourism outweigh the disadvantages?' },
{ id: 'w2k', kind: 'Opinion', topic: 'media', q: 'Social media has made it harder for people to know what is true. To what extent do you agree or disagree?' },
{ id: 'w2l', kind: 'Discussion', topic: 'edu', q: 'Some people think that children should learn practical skills such as cooking and managing money at school, while others think that schools should concentrate on academic subjects. Discuss both views and give your own opinion.' },
{ id: 'w2m', kind: 'Two-part question', topic: 'work', q: 'Many people today work from home. Why has this become so common? What effects does it have on workers and on society?' },
{ id: 'w2n', kind: 'Opinion', topic: 'gov', q: 'Governments should spend money on public services rather than on the arts, such as music and theatre. To what extent do you agree or disagree?' },
{ id: 'w2o', kind: 'Advantages / disadvantages', topic: 'city', q: 'In many countries, people are moving from the countryside to big cities. Do the advantages of this trend outweigh the disadvantages?' }
];
export const letters = [
{ id: 'wga', kind: 'General: letter', q: 'You recently bought a piece of equipment for your kitchen, but it did not work. You phoned the shop, but no action was taken. Write a letter to the shop manager. In your letter: describe the problem with the equipment; explain what happened when you phoned the shop; say what you would like the manager to do. Write at least 150 words.' },
{ id: 'wgb', kind: 'General: letter', q: 'A friend from another country is going to visit your city for the first time. Write a letter to your friend. In your letter: suggest the best time of year to come; describe some places you would like to show him or her; explain what clothes and other things to bring. Write at least 150 words.' }
];
export const phrases = [
['Giriş (Task 2)', ['It is often argued that ...', 'Opinions differ as to whether ...', 'While I accept that ..., I believe that ...']],
['Səbəb və nəticə', ['As a result, ...', '..., which in turn leads to ...', 'This is largely due to ...', 'One consequence of this is that ...']],
['Güzəşt', ['Admittedly, ...', 'Although this may be true in some cases, ...', 'This does not necessarily mean that ...']],
['Nümunə', ['A good example of this is ...', 'This can be seen in ..., where ...', 'To illustrate, ...']],
['Task 1 overview', ['Overall, it is clear that ...', 'The most striking feature is ...', 'By contrast, ... remained stable']],
['Task 1 müqayisə', ['almost twice as high as', 'a mere 2%', 'just over a third of', 'This figure was followed by ...', '... respectively']]
];
