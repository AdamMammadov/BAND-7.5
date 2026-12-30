export default {
id: 'L2', title: 'Listening Test 2', kind: 'full', level: 'B2-C1',
parts: [
{
title: 'Part 1: Dil kursuna yazılma',
voices: { N: 'bm_daniel', W: 'bf_lily', M: 'bm_fable' },
names: { N: 'Narrator', W: 'Student', M: 'Course adviser' },
script: `
N: Part one. You will hear a telephone conversation between an adviser at a language centre and a woman who wants to join a course. First, you have some time to look at questions one to six.
[p15]
N: Now listen carefully, and answer questions one to six.
M: Good afternoon, Bridgeford Language Centre.
W: Hello. I'm calling about your evening classes. I'd like to learn some Italian before the summer.
M: Lovely. We've got a few options. Is it for work, or for pleasure?
W: Well, my sister's getting married in Verona in July, so I'd like to be able to talk to people at the wedding.
M: What a nice reason. So, we have a beginners' class on Mondays, but I'm afraid that's already full. There's another on Wednesday evenings, which still has four places, and one on Saturday mornings.
W: I work on Saturdays, so it'd have to be the Wednesday one.
M: No problem. That starts at a quarter to seven, and it lasts for an hour and a half.
W: A quarter to seven. That gives me time to get there from the office. Where exactly are the classes?
M: They used to be here in the main building, but we're having some work done, so at the moment they're at the library, on Castle Street. It's room nine, on the first floor.
W: Oh, I know it. It's opposite the cinema, isn't it?
M: That's right. You might find it hard to park there, so most people use the car park behind the market. It's free after six.
W: Good to know. And how long is the course?
M: It runs for ten weeks. The next one begins on the fourteenth of April.
W: That's perfect timing.
N: Before you hear the rest of the conversation, you have some time to look at questions seven to ten.
[p12]
N: Now listen, and answer questions seven to ten.
W: And what does it cost?
M: The normal fee is a hundred and sixty pounds, but if you're a student or over sixty, it's a hundred and twenty.
W: I'm neither, I'm afraid.
M: Then it's a hundred and sixty. That covers everything except the coursebook, which you can get from us, or buy second-hand if you prefer.
W: OK. Is there anything I need to bring to the first lesson?
M: Just a notebook, really. Oh, and some headphones, because you'll do a bit of listening practice on the tablets.
W: Fine. And will there be a test at the end?
M: No, there isn't an exam, but in the last week you give a short presentation. It's only three or four minutes, and it's all very friendly.
W: That sounds a bit frightening! But I suppose it's good practice for the wedding.
M: Exactly. Now, let me take your details. What's your name?
W: It's Sophie Hartwell. H, A, R, T, W, E, double L.
M: And your email?
W: It's sophie dot hartwell, all one word after the dot, at quickpost dot com.
M: Great. And one last question. How did you hear about us? Was it the website?
W: No, actually, a colleague recommended you. She did the Spanish course last year.
M: Oh, that's always nice to hear. Right, I'll send you a link so you can pay online.
N: That is the end of part one.
`,
groups: [
{ t: 'gap', tag: 'form', lim: 'ONE WORD AND/OR A NUMBER', title: 'Bridgeford Language Centre', text: `
- Language: Italian
- Reason: her sister's [[1]]
- Day of class: [[2]]
- Start time: [[3]] pm
- Place: Room 9 at the [[4]] on Castle Street
- Free parking after six behind the [[5]]
- Length of course: [[6]] weeks
- Fee: £[[7]]
- Bring: a notebook and some [[8]]
- In the final week: give a short [[9]]
- Heard about the centre from a [[10]]`,
a: { 1: ['wedding'], 2: ['Wednesday', 'Wednesdays'], 3: ['6.45', '6:45', '6 45', '18:45'], 4: ['library'], 5: ['market'], 6: ['10', 'ten'], 7: ['160'], 8: ['headphones'], 9: ['presentation'], 10: ['colleague'] },
ex: { 1: '"My sister\'s getting married" eşidilir, sonra "at the wedding". Boşluğa isim lazımdır.', 2: 'Monday doludur, Saturday işləyir. Wednesday düzgün yazılışı: Wed-nes-day.', 3: '"A quarter to seven" = 6.45. "Quarter to/past" ifadələrini rəqəmə çevirməyi məşq et.', 4: '"They used to be here in the main building, but... at the library". "Used to" köhnə məlumatdır.', 5: 'Cinema sadəcə qonşu binadır, parking "behind the market".', 6: '"It runs for ten weeks".', 7: 'Endirimli 120 ona aid deyil: "I\'m neither".', 8: '"And some headphones". Cəm formada yaz.', 9: 'Exam yoxdur, "short presentation" var.', 10: 'Website təklif olunur, amma "No, actually, a colleague". Yazılışı: colleague.' } }
]
},
{
title: 'Part 2: Yeni idman mərkəzinin açılışı',
voices: { N: 'bm_daniel', S: 'bm_george' },
names: { N: 'Narrator', S: 'Presenter' },
script: `
N: Part two. You will hear a local radio presenter talking about a new leisure centre. First, you have some time to look at questions eleven to fifteen.
[p18]
N: Now listen, and answer questions eleven to fifteen.
S: Welcome back to Weekend Local. Now, after nearly three years of building work, the Marsh Lane Leisure Centre finally opens its doors this Saturday, and I was lucky enough to be shown around earlier this week.
S: You might remember that the project was due to be finished last spring. People have blamed the bad weather, and there were arguments about the budget too, but the actual cause of the delay was something quite different. When the workers were digging the foundations, they discovered the remains of a Roman house, and everything had to stop while experts examined it. Part of the old floor can now be seen under glass in the entrance hall, and it looks wonderful.
S: So what's special about the building? It's certainly not the biggest centre in the region, and it won't win any prizes for beauty. But it produces all of its own electricity, thanks to the panels on its roof, and the pool is heated by warm air from the computer centre next door. The manager told me that no other leisure centre in the country does this.
S: The part that impressed me most was the climbing wall. I expected to like the pool, and it's perfectly nice, but the climbing wall is fourteen metres high, and there are routes for complete beginners as well as experts. I had a go myself, and I can tell you that I was terrified and delighted at the same time.
S: If you want to become a member, there are several types of card. The one I'd recommend for most people is the off-peak card. It's half the price of the full membership, and you can use everything, as long as you come before four in the afternoon on weekdays. Weekends are included all day, which surprised me.
S: And a word of warning about Saturday. The opening ceremony is at ten, and the swimmer Laura Finch will be there to cut the ribbon. The organisers are expecting two thousand people, and there are only eighty parking spaces. So leave the car at home. There'll be a free bus every ten minutes from the railway station.
N: Before you hear the rest of the talk, you have some time to look at questions sixteen to twenty.
[p18]
N: Now listen, and answer questions sixteen to twenty.
S: Now, let me tell you about some of the classes that will be on offer, because there are some unusual ones.
S: First, Aqua Fit. This is exercise in the water, and it's gentle on your knees and back, so it's especially good for anyone who's recovering from an injury. You do need a note from your doctor, though.
S: Then there's Family Yoga. The idea is that parents and children do it together. It's great fun, but it's so popular that places have to be reserved at least a week in advance.
S: Box and Burn is the hardest class on the timetable. I watched ten minutes of it and felt exhausted. The good news is that your first session won't cost you anything, so you can see whether it's for you.
S: Walking Football is exactly what it sounds like. Football, but nobody's allowed to run. It's for the over fifties only, and there's tea and cake afterwards, which is apparently the main attraction.
S: And finally, Night Swim. On Fridays, the pool stays open until midnight, the lights are turned down, and there's live music, played by students from the local college. I think that's going to be a big hit.
S: For the full timetable, have a look at the centre's website. And now, the weather.
N: That is the end of part two.
`,
groups: [
{ t: 'mcq', tag: 'mcq', items: [
{ n: 11, q: 'Why did the centre open later than planned?', o: ['The weather was poor.', 'There was not enough money.', 'Historical remains were found.'], a: 'C', ex: '"The actual cause of the delay was something quite different... a Roman house". Weather və budget insanların fikridir, "actual" həqiqi səbəbi verir.' },
{ n: 12, q: 'What makes the building unique in the country?', o: ['its size', 'the way it gets its energy', 'its attractive design'], a: 'B', ex: 'Own electricity və hovuzun qızdırılması = the way it gets its energy. Ölçü və gözəllik inkar olunur.' },
{ n: 13, q: 'Which part of the centre did the presenter like best?', o: ['the climbing wall', 'the pool', 'the entrance hall'], a: 'A', ex: '"The part that impressed me most was the climbing wall".' },
{ n: 14, q: 'People with an off-peak card', o: ['cannot come at weekends.', 'cannot use all the facilities.', 'cannot come on weekday evenings.'], a: 'C', ex: '"Before four in the afternoon on weekdays" = axşam olmaz. Weekend daxildir, "you can use everything".' },
{ n: 15, q: 'On Saturday, the presenter advises people to', o: ['arrive before ten.', 'use public transport.', 'buy a ticket in advance.'], a: 'B', ex: '"Leave the car at home. There\'ll be a free bus".' } ] },
{ t: 'match', tag: 'features', lead: 'What does the presenter say about each class?', opts: [['A', 'It includes live entertainment.'], ['B', 'The first class is free.'], ['C', 'It has an age limit.'], ['D', 'It must be booked early.'], ['E', 'It requires medical permission.'], ['F', 'It takes place outdoors.'], ['G', 'It needs special equipment.']], items: [
{ n: 16, q: 'Aqua Fit', a: 'E', ex: '"A note from your doctor" = medical permission.' },
{ n: 17, q: 'Family Yoga', a: 'D', ex: '"Reserved at least a week in advance" = booked early.' },
{ n: 18, q: 'Box and Burn', a: 'B', ex: '"Your first session won\'t cost you anything" = free.' },
{ n: 19, q: 'Walking Football', a: 'C', ex: '"For the over fifties only" = age limit.' },
{ n: 20, q: 'Night Swim', a: 'A', ex: '"Live music, played by students" = live entertainment.' } ] }
]
},
{
title: 'Part 3: Qida israfı haqqında təqdimat',
voices: { N: 'bm_daniel', A: 'bf_emma', B: 'bm_lewis' },
names: { N: 'Narrator', A: 'Maya', B: 'Oliver' },
script: `
N: Part three. You will hear two students called Maya and Oliver discussing a presentation on food waste. First, you have some time to look at questions twenty-one to twenty-four.
[p18]
N: Now listen, and answer questions twenty-one to twenty-four.
A: Hi, Oliver. Shall we go through the food waste presentation? It's only a week away.
B: Yes, let's. I read that report you sent me. I thought it was excellent.
A: I liked it too, although I found some of the figures hard to believe. Did you see that households throw away more than shops and restaurants put together?
B: I did, and that's what really surprised me. I'd always assumed that supermarkets were the worst. They're the ones you see in the news.
A: Same here. I think most of the class will think so too. So why don't we start with a question? We could ask everyone to guess who wastes the most, and then show them the real numbers.
B: Rather than starting with a definition? Yes, much better. Doctor Allen always complains that presentations begin with definitions.
A: Good. Now, the experiment you did at home. How did that go?
B: Well, I kept a food diary for two weeks, and wrote down everything I threw away. I expected it to be mostly leftovers from cooking, but in fact it was things I'd never even opened. Salad, mainly. I buy it because I feel I should, and then I don't eat it.
A: Ha! I'm exactly the same. So you were buying with good intentions.
B: Right. And the funny thing is, once I started writing it down, I wasted much less. By the second week it was almost nothing.
A: That's interesting, but it's also a bit of a problem, isn't it? If keeping a diary changes your behaviour, then the results don't show what people normally do.
B: Hmm, I hadn't thought of that. You're right. We should mention it as a limitation.
A: Definitely. It'll show that we've thought about the method.
N: Before you hear the rest of the discussion, you have some time to look at questions twenty-five to thirty.
[p18]
N: Now listen, and answer questions twenty-five to thirty.
B: So, next we want to look at solutions from different countries. I've made some notes. Shall I run through them, and you tell me what you think?
A: Go on, then.
B: OK, so France was the first country to stop large supermarkets from destroying food they haven't sold. They have to offer it to charities.
A: That's a strong example, but everybody knows about it. I'm sure other groups will use it as well. I'd just mention it in one sentence.
B: Fair enough. Then there's South Korea. People there pay for the food waste they produce. There's a bin with a sort of scale in it, and you're charged by weight.
A: I love that one. We should spend the most time on it. Have you got a photo of the bins?
B: I can find one. Then Denmark, where there are shops selling food that's past its best-before date, at a big discount.
A: Hmm. Is that still happening? I read that one of the main shops had closed. We'd better check the facts before we include that.
B: OK, I'll look into it. And the last one's Japan, the campaign that asks shoppers to take the older products from the front of the shelf.
A: I like it, but I'm not sure there's any evidence that it works. Let's leave it out, unless we have time to fill.
B: We won't. We've only got fifteen minutes. So, how shall we finish?
A: I think people remember things they can do themselves. So maybe three simple tips. For example, plan your meals before you go shopping.
B: Yes, and understand the labels. Lots of people think that best before means the food is dangerous after that date, when it's only about quality.
A: Good one. And the third could be freezing. People don't realise how many things you can freeze. Bread, cheese, even eggs, if you take them out of the shell.
B: Great. What about a handout?
A: Doctor Allen said she doesn't want any more paper, so I'll put the slides online, with the list of sources.
B: Perfect. And I'll time us when we practise. Shall we say Thursday?
A: Thursday's good. See you then.
N: That is the end of part three.
`,
groups: [
{ t: 'mcq', tag: 'mcq', items: [
{ n: 21, q: 'What surprised Oliver in the report?', o: ['how much food supermarkets waste', 'how much food is wasted at home', 'how little restaurants waste'], a: 'B', ex: '"Households throw away more than shops and restaurants put together... that\'s what really surprised me". Households = at home.' },
{ n: 22, q: 'How will the students begin their presentation?', o: ['by asking the audience to guess', 'by defining food waste', 'by showing a news report'], a: 'A', ex: '"Ask everyone to guess who wastes the most".' },
{ n: 23, q: 'What did Oliver mostly throw away?', o: ['leftovers from meals', 'food he had cooked badly', 'food he had not opened'], a: 'C', ex: '"I expected it to be mostly leftovers, but in fact it was things I\'d never even opened". "But in fact" cavabı göstərir.' },
{ n: 24, q: 'According to Maya, the problem with the food diary is that', o: ['two weeks is too short.', 'it makes people behave differently.', 'people forget to write in it.'], a: 'B', ex: '"Keeping a diary changes your behaviour" = behave differently.' } ] },
{ t: 'match', tag: 'features', lead: 'What do the students decide to do about each example?', opts: [['A', 'make it the main example'], ['B', 'check that it is still true'], ['C', 'mention it briefly'], ['D', 'not include it'], ['E', 'show a video about it']], items: [
{ n: 25, q: 'France', a: 'C', ex: '"Just mention it in one sentence" = briefly.' },
{ n: 26, q: 'South Korea', a: 'A', ex: '"We should spend the most time on it" = main example. Photo deyilir, video yox.' },
{ n: 27, q: 'Denmark', a: 'B', ex: '"We\'d better check the facts".' },
{ n: 28, q: 'Japan', a: 'D', ex: '"Let\'s leave it out" = not include.' } ] },
{ t: 'multi', tag: 'multi', n: [29, 30], q: 'Which TWO pieces of advice will the students give at the end?', o: ['buy smaller amounts', 'learn what date labels mean', 'share food with neighbours', 'keep more food in the freezer', 'write a food diary'], a: ['B', 'D'], ex: 'Üç məsləhət: plan meals, understand the labels, freezing. Variantlarda ikisi var: B və D.' }
]
},
{
title: 'Part 4: Mühazirə, şəhər ağacları',
voices: { N: 'bm_daniel', L: 'bf_isabella' },
names: { N: 'Narrator', L: 'Lecturer' },
script: `
N: Part four. You will hear part of a lecture about trees in cities. First, you have some time to look at questions thirty-one to forty.
[p25]
N: Now listen, and answer questions thirty-one to forty.
L: Good morning. Today we're going to look at trees in cities: what they do for us, why so many of them die young, and what can be done about it.
L: Let's begin with the benefits. The best known is, of course, temperature. On a hot summer afternoon, a street with trees may be several degrees cooler than one without. Part of this is simply shade. But trees also release water through their leaves, and as that water evaporates, it takes heat out of the air. So a large tree works a little like an air conditioner, except that it doesn't need any electricity.
L: The second benefit is less obvious, and it has to do with rain. In a city, most of the ground is covered with hard surfaces, so when there's a storm, the water has nowhere to go, and you get flooding. The leaves and branches of a tree catch some of the rain, and slow it down, and the roots help the soil to absorb the rest.
L: Then there's the effect on people. A well known study in the nineteen eighties looked at patients in a hospital in Pennsylvania who had all had the same operation. Some of them could see trees from the window, and others could only see a brick wall. The patients with the view of the trees went home sooner, on average, and they needed less medication for pain. More recent research has found links with lower levels of stress, and, in some cities, with lower crime.
L: And there's an economic argument too. Houses on streets with trees tend to sell for higher prices, and shoppers say they're willing to spend more in shopping areas that are green.
L: So, trees are a good investment. But the life of a city tree is a hard one. In a forest, an oak tree may live for several hundred years. In a city street, many trees don't survive for more than about twenty.
L: Why is this? People often think it's pollution. In fact, many species cope with dirty air quite well. The biggest problem is under the ground, and it's space. The soil beneath a pavement has been pressed down so hard that it's almost like rock. The roots can't push through it, and there's very little oxygen or water for them. Another problem in cold countries is salt, which is put on the roads in winter, and then washes into the soil.
L: And there's a further danger, which is lack of variety. In the twentieth century, thousands of streets in North America were planted with a single species, the American elm. It was a beautiful tree, and it grew fast. But when a disease arrived from Europe, it spread from one tree to the next, and tens of millions of them were lost. Foresters today suggest a simple rule: that no more than ten per cent of the trees in a city should belong to one species.
L: So what can cities do? The most effective step is to give the roots a better home. In Stockholm, engineers have developed a system in which trees are planted in a mixture of large stones and soil. The stones carry the weight of the traffic, and the gaps between them leave room for the roots. Trees planted in this way have grown much faster than the ones around them.
L: Another step is care in the early years. A newly planted tree needs regular watering for at least two or three summers. Many cities have a budget for planting, because planting looks good in the newspapers, but they have nothing for maintenance. Some have found a clever answer to this. They ask residents to adopt a tree outside their home, and to look after it. In New York, volunteers can even take a course and receive a licence, which allows them to cut branches.
L: Finally, technology can help. In Melbourne, the council gave every tree an email address, so that people could report problems. What they didn't expect was that people would start writing love letters to the trees. It sounds funny, but it tells us something important: that people care about the trees they live with. And that may be the best protection of all.
N: That is the end of part four.
`,
groups: [
{ t: 'gap', tag: 'notes', lim: 'ONE WORD ONLY', title: 'Trees in cities', text: `
## Benefits
- Trees cool the street by giving [[31]] and by releasing water
- They reduce [[32]] after heavy storms
- Hospital patients who could see trees needed less medication for [[33]]
- Some cities have found a link with less [[34]]
- [[35]] on streets with trees cost more
## Problems
- The main difficulty is a lack of [[36]] under the ground
- In cold countries, [[37]] from the roads damages the soil
- American elms were killed by a [[38]] because only one species had been planted
## Solutions
- Stockholm: trees are planted in a mixture of soil and [[39]]
- New York: volunteers who take a course get a [[40]] to cut branches`,
a: { 31: ['shade'], 32: ['flooding', 'floods'], 33: ['pain'], 34: ['crime'], 35: ['houses'], 36: ['space'], 37: ['salt'], 38: ['disease'], 39: ['stones'], 40: ['licence', 'license'] },
ex: { 31: '"Part of this is simply shade".', 32: '"The water has nowhere to go, and you get flooding".', 33: '"They needed less medication for pain".', 34: '"In some cities, with lower crime". Stress ümumi araşdırmaya aiddir, "some cities" isə crime-a.', 35: '"Houses on streets with trees tend to sell for higher prices".', 36: '"The biggest problem is under the ground, and it\'s space". Pollution tələdir: "people often think".', 37: '"Another problem in cold countries is salt".', 38: '"When a disease arrived from Europe".', 39: '"Large stones and soil". Cəm: stones.', 40: '"Take a course and receive a licence". Britaniya (licence) və Amerika (license) yazılışı qəbul olunur.' } }
]
}
]
};
