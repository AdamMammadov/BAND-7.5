export default {
id: 'L1', title: 'Listening Test 1', kind: 'full', level: 'B2-C1',
parts: [
{
title: 'Part 1: Daşınma şirkətinə zəng',
voices: { N: 'bm_lewis', W: 'bf_emma', M: 'bm_george' },
names: { N: 'Narrator', W: 'Agent', M: 'Customer' },
script: `
N: Part one. You will hear a telephone conversation between a customer and an employee of a removal company. First, you have some time to look at questions one to five.
[p15]
N: Now listen carefully, and answer questions one to five.
W: Good morning, Swift Removals, Helen speaking. How can I help you?
M: Oh, hello. I'm moving house next month, and I'd like to get a quote, please.
W: Of course. I'll just take a few details first. Could I have your full name?
M: Yes, it's Daniel Thorne. That's T, H, O, R, N, E.
W: Thorne, with an E at the end. Lovely. And a contact number?
M: It's oh double seven eight six, three four one, nine oh two.
W: Three four one, nine oh two. Got it. And when are you hoping to move?
M: Well, I was planning on the twenty-first of March, but that's a Friday and I can't get the day off work. So it'll have to be the Sunday, the twenty-third.
W: The twenty-third of March. That's fine, we do work on Sundays. Now, tell me about the place you're moving out of. Is it a house or a flat?
M: It's a flat, on the third floor.
W: And is there a lift in the building?
M: I'm afraid there isn't one, no. There used to be a plan to put one in, but it never happened. So everything has to come down the stairs.
W: That's all right, but it does mean we'll send an extra person. How many bedrooms are there?
M: Three, officially, but one of them is really just my office, and I'm leaving that furniture behind for the next tenant. So there are only two that you'd need to empty.
W: Right, I'll put down two then.
N: Before you hear the rest of the conversation, you have some time to look at questions six to ten.
[p15]
N: Now listen, and answer questions six to ten.
W: Now, is there anything particularly large or heavy? A fridge, for example, or a sofa bed?
M: The fridge belongs to the landlord, so that's staying. But I do have a piano. It's not a full-size one, it's an upright, but it still weighs a lot.
W: OK, that's useful to know. We've got special equipment for those. Anything that needs to be taken apart?
M: The bed comes apart easily, and I can do that myself the night before. But I'd like some help with the wardrobe. It won't fit through the bedroom door unless it's in pieces.
W: No problem, our team can take care of that. And will everything be going straight to your new address?
M: Actually, no. My new place isn't ready yet. They're still painting it. So I was wondering whether you could keep some boxes for me.
W: Yes, we have a secure warehouse. How long would you need it for? The minimum is four weeks.
M: I think it'll be a bit longer than that. The builders said a month, but I don't really trust them, so let's say six weeks.
W: Very sensible. Right, let me just work that out for you. With the extra person, and the storage, it comes to five hundred and thirty pounds. Oh, wait a moment. If you book before the end of this week there's a discount, so that brings it down to four hundred and eighty-five.
M: Four hundred and eighty-five. That's better than I expected. Does that include packing materials?
W: The boxes and tape are extra, I'm afraid. But what is included is insurance, up to the value of twenty thousand pounds.
M: Oh, good. That's what I was most worried about, to be honest. Well, could you send me all of that by email?
W: Of course. I'll do it straight away.
N: That is the end of part one.
`,
groups: [
{ t: 'gap', tag: 'form', lim: 'ONE WORD AND/OR A NUMBER', title: 'Swift Removals: quotation form', text: `
| Name | Daniel [[1]] |
| Phone | 07786 341 902 |
| Moving date | [[2]] March |
| Current home | third-floor flat, no [[3]] |
| Bedrooms to empty | [[4]] |
| Large items | a [[5]] |
| Help needed with | taking apart the [[6]] |
| Storage | boxes for [[7]] weeks |
| Total price | £[[8]] if booked this week |
| Not included | boxes and [[9]] |
| Included | [[10]] up to £20,000 |`,
a: { 1: ['Thorne'], 2: ['23', '23rd', 'twenty-third'], 3: ['lift'], 4: ['2', 'two'], 5: ['piano'], 6: ['wardrobe'], 7: ['6', 'six'], 8: ['485'], 9: ['tape'], 10: ['insurance'] },
ex: { 1: 'Ad hərflənir: T-H-O-R-N-E. Hərfləmədə E, I, A və G, J hərflərini qarışdırma.', 2: 'Tələ: əvvəl "twenty-first" deyilir, sonra "but" ilə dəyişir. "But", "actually", "so it\'ll have to be" eşidəndə cavab adətən dəyişir.', 3: 'Lift yoxdur: "is there a lift?" sualına "there isn\'t one".', 4: 'Tələ: "Three, officially, but..." Boşaldılacaq otaq ikidir.', 5: 'Fridge qalır (ev sahibinindir). Piano aparılır.', 6: 'Bed özü sökür, köməyi wardrobe üçün istəyir.', 7: 'Minimum 4 həftə, ustalar "a month" deyib, amma yekun "six weeks".', 8: 'Tələ: 530 əvvəl deyilir, endirimlə 485 olur.', 9: '"The boxes and tape are extra", yəni qiymətə daxil deyil.', 10: '"What is included is insurance".' } }
]
},
{
title: 'Part 2: Təbiət parkında könüllülər',
voices: { N: 'bm_lewis', S: 'bf_isabella' },
names: { N: 'Narrator', S: 'Park manager' },
script: `
N: Part two. You will hear the manager of a nature park talking to a group of new volunteers. First, you have some time to look at questions eleven to fourteen.
[p15]
N: Now listen, and answer questions eleven to fourteen.
S: Good morning, everyone, and welcome to Fenwick Nature Park. It's great to see so many new volunteers. My name's Carol, and I've been running the park for the last five years, although I first came here as a volunteer myself, just like you, about twelve years ago.
S: Let me tell you a little about the place. A lot of people assume this has always been countryside, but in fact, until nineteen seventy-four, it was a quarry. Stone was cut here for the railway stations in the city. When the company closed, the land was offered to a housing developer, but local residents ran a campaign, raised the money, and bought it themselves. And that's why we're still owned by the community today, and not by the council, as most visitors think.
S: Now, what will you be doing? In previous years, volunteers mainly worked on paths and fences. We now have a contractor for the heavy work, so this season your most important job will be talking to visitors: answering questions, pointing out birds and plants, and so on. Some of you may also be asked to help in the café at busy weekends, but that's entirely up to you.
S: One rule I must stress. We don't mind what you wear, although strong boots are a good idea. We used to ask people to sign in at the office, but now you do that on your phone. What you absolutely must do is work in pairs. The ground near the water can be dangerous, and nobody should be there alone, not even for five minutes.
S: As a thank you, you'll get free parking, which everybody gets, in fact. But volunteers also receive a family ticket to our summer concert. We did think about giving discounts in the gift shop, but we found that people hardly ever used them.
N: Before you hear the rest of the talk, you have some time to look at questions fifteen to twenty.
[p20]
N: Now listen, and answer questions fifteen to twenty.
S: Right, let's have a look at the map, so you can find your way around. We're standing at the main entrance, at the bottom of the map. Straight ahead of you is the lake, right in the middle of the park.
S: If you need a break, the volunteers' room is very close. As you come in through the entrance, it's the first building on your left, just before the path begins to go round the lake.
S: The café is a bit further on. Take the path to the right of the lake, and you'll find it about halfway up, right beside the water. It has a lovely view from the terrace.
S: The bird hide, where visitors can watch the birds without disturbing them, is on the opposite side of the lake from the café, so on the left-hand path, also about halfway up and next to the water.
S: Then we have the picnic area. Follow the path right to the top of the lake. There's a small wood in the top left-hand corner of the park, and the picnic area is between the wood and the lake.
S: The education centre, where school groups go, is in the top right-hand corner. It's the largest building we have, and there's a separate gate behind it for coaches.
S: And finally, the tool store. You'll probably need this on your first day. It's on the right as you come in, past the car park, in the bottom right-hand corner. Please make sure it's locked at the end of the day.
S: Now, are there any questions before we start?
N: That is the end of part two.
`,
groups: [
{ t: 'mcq', tag: 'mcq', items: [
{ n: 11, q: 'Before it became a park, the land was used for', o: ['housing.', 'cutting stone.', 'a railway station.'], a: 'B', ex: '"It was a quarry. Stone was cut here for the railway stations". C-də railway sözü tələdir: daş stansiyalar üçün kəsilirdi, yer stansiya deyildi.' },
{ n: 12, q: 'The park is now owned by', o: ['the city council.', 'a private company.', 'local people.'], a: 'C', ex: '"Owned by the community today, and not by the council, as most visitors think".' },
{ n: 13, q: 'This season, the main task of volunteers will be', o: ['giving information to the public.', 'repairing paths and fences.', 'serving in the café.'], a: 'A', ex: '"Talking to visitors: answering questions" = giving information. Paths and fences keçmiş illərdədir, café könüllüdür.' },
{ n: 14, q: 'What must volunteers always do?', o: ['wear strong boots', 'sign in at the office', 'work with another person'], a: 'C', ex: '"Work in pairs" = work with another person. "Must" sözünə fikir ver: A yalnız məsləhətdir, B köhnə qaydadır.' } ] },
{ t: 'match', tag: 'map', lead: 'Xəritəyə bax. Hər yer üçün düzgün hərfi (A-H) seç.', map: 'park', opts: [['A', ''], ['B', ''], ['C', ''], ['D', ''], ['E', ''], ['F', ''], ['G', ''], ['H', '']], items: [
{ n: 15, q: "volunteers' room", a: 'A', ex: 'Girişdən sonra solda ilk bina: "the first building on your left".' },
{ n: 16, q: 'café', a: 'F', ex: 'Sağ yolla, gölün yanında, yarı yolda: "about halfway up, right beside the water".' },
{ n: 17, q: 'bird hide', a: 'B', ex: 'Café ilə üzbəüz, gölün sol tərəfi: "on the opposite side of the lake from the café".' },
{ n: 18, q: 'picnic area', a: 'D', ex: '"Between the wood and the lake": sol yuxarıdakı meşə ilə göl arasında.' },
{ n: 19, q: 'education centre', a: 'E', ex: 'Sağ yuxarı künc: "top right-hand corner".' },
{ n: 20, q: 'tool store', a: 'H', ex: 'Avtodayanacaqdan keçib sağ aşağı künc: "bottom right-hand corner".' } ] }
]
},
{
title: 'Part 3: Tələbələr və müəllim layihəni müzakirə edir',
voices: { N: 'bm_lewis', T: 'bm_daniel', A: 'bf_alice', B: 'bm_fable' },
names: { N: 'Narrator', T: 'Dr Reid', A: 'Priya', B: 'Tom' },
script: `
N: Part three. You will hear two students called Priya and Tom talking to their tutor about a research project on electric bicycles. First, you have some time to look at questions twenty-one to twenty-five.
[p18]
N: Now listen, and answer questions twenty-one to twenty-five.
T: Come in, both of you. So, how's the project on electric bikes going?
A: Pretty well, thanks, Doctor Reid. We've finished the survey, and we got a hundred and forty replies.
T: That's a decent number. And why did you choose this topic in the end? I remember you were also thinking about car sharing.
B: Yes, we were. There's a lot written about car sharing already, which would have made the reading easier. But we realised that hardly anyone had looked at e-bikes in smaller towns. All the studies are about big cities.
A: And that was what convinced us. It wasn't so much personal interest. Neither of us even owns a bike.
T: Fair enough. A gap in the research is always a good reason. So, what did the survey tell you? What were the main reasons people gave for buying one?
A: Well, we expected money to be at the top. You know, petrol prices and so on. But it was mentioned by fewer than ten per cent.
B: What came up again and again was hills. People said they'd given up cycling because the town is so steep, and the e-bike let them start again.
A: And the other big one was not arriving at work hot and sweaty. Lots of people said they'd never cycle to the office otherwise.
T: Interesting. What about the environment?
B: People agreed it was a good thing, but when we asked whether it had influenced their decision, most of them said not really.
T: That's honest of them. And were there any problems with the survey itself?
A: One, yes. We put it online, so we hardly got any answers from people over sixty-five. And according to the bike shops, they're one of the biggest groups of buyers.
T: Ah. That's quite a serious weakness. You'll have to deal with that somehow.
B: We thought about sending out paper copies, but there isn't time. So we're going to visit two cycling clubs for retired people next week, and talk to them face to face.
T: Good solution. And how did you find working with the statistics software?
B: To be honest, I was dreading it, because I'd heard it was complicated. But there's a set of videos on the library website, and after watching those it was fairly straightforward.
A: I'd actually used it before, but I still learned a few things from them.
N: Before you hear the rest of the discussion, you have some time to look at questions twenty-six to thirty.
[p18]
N: Now listen, and answer questions twenty-six to thirty.
T: So, let's talk about the report. Which parts have you written?
A: I've done a first draft of the introduction. I think it's more or less there, but it's over nine hundred words, and the limit's five hundred.
T: Then you'll need to be strict with yourself. Cut it down before you show it to me.
B: I've been doing the literature review. I've got lots of good sources, but I've just described them one after the other. It's a bit of a list, really.
T: That's very common. Try grouping the studies by theme rather than by author. Change the order, and the argument will become much clearer.
B: OK, I'll reorganise it.
T: What about the methodology?
A: That's finished, and a friend on the course has checked it. We don't think it needs anything else.
T: Good. If you're both happy, leave it alone. And the results section?
B: We've got all the numbers in there, but at the moment it's just text. It's pretty hard to follow.
T: Then put some charts in. Two or three would be enough. Readers should be able to see the pattern at a glance.
A: Yes, we were going to ask you about that.
T: And finally, the conclusion?
A: We haven't started it, because we can't until we've talked to the cycling clubs.
T: Quite right. Leave that until the very end. There's no point writing it now and then having to do it all over again. Let's meet again in two weeks, then.
B: Great. Thank you, Doctor Reid.
N: That is the end of part three.
`,
groups: [
{ t: 'mcq', tag: 'mcq', items: [
{ n: 21, q: 'Why did the students choose the topic of electric bikes?', o: ['They are both keen cyclists.', 'Little research had been done in places like theirs.', 'There were plenty of sources to read.'], a: 'B', ex: '"Hardly anyone had looked at e-bikes in smaller towns" = little research. "Hardly" inkar mənası verir. C car sharing haqqındadır.' } ] },
{ t: 'multi', tag: 'multi', n: [22, 23], q: 'Which TWO reasons for buying an e-bike were given most often in the survey?', o: ['saving money on fuel', 'being able to manage hills', 'helping the environment', 'staying fresh on the way to work', 'keeping fit'], a: ['B', 'D'], ex: 'Hills "again and again" çəkilib, "not arriving at work hot and sweaty" = staying fresh. Pul 10%-dən az, ətraf mühit qərara təsir etməyib. Keeping fit heç deyilmir.' },
{ t: 'mcq', tag: 'mcq', items: [
{ n: 24, q: 'What was the main problem with the survey?', o: ['Older people were not well represented.', 'Too few people answered it.', 'The questions were unclear.'], a: 'A', ex: '"We hardly got any answers from people over sixty-five". Ümumi say (140) yaxşı sayılır.' },
{ n: 25, q: 'What does Tom say about the statistics software?', o: ['He had used it before.', 'It was easier than he had expected.', 'The library training was too long.'], a: 'B', ex: '"I was dreading it... but it was fairly straightforward". Əvvəl istifadə edən Priya idi, Tom yox: kimin danışdığına fikir ver.' } ] },
{ t: 'match', tag: 'features', lead: 'What do the speakers decide to do with each part of the report?', opts: [['A', 'add visual material'], ['B', 'change the structure'], ['C', 'make it shorter'], ['D', 'write it last'], ['E', 'leave it as it is'], ['F', 'check the spelling']], items: [
{ n: 26, q: 'introduction', a: 'C', ex: '"Cut it down": 900 söz, limit 500.' },
{ n: 27, q: 'literature review', a: 'B', ex: '"Change the order", "I\'ll reorganise it" = change the structure.' },
{ n: 28, q: 'methodology', a: 'E', ex: '"Leave it alone" = leave it as it is.' },
{ n: 29, q: 'results', a: 'A', ex: '"Put some charts in" = add visual material.' },
{ n: 30, q: 'conclusion', a: 'D', ex: '"Leave that until the very end" = write it last.' } ] }
]
},
{
title: 'Part 4: Mühazirə, buz ticarəti',
voices: { N: 'bm_lewis', L: 'bm_george' },
names: { N: 'Narrator', L: 'Lecturer' },
script: `
N: Part four. You will hear part of a lecture about the history of the international ice trade. First, you have some time to look at questions thirty-one to forty.
[p25]
N: Now listen, and answer questions thirty-one to forty.
L: Good afternoon. In today's lecture I'd like to look at a business that was once enormous, and that has now been almost completely forgotten: the trade in natural ice.
L: We take cold drinks and frozen food for granted, but before the invention of the refrigerator, ice was something you had to collect in winter and store. Wealthy families in Europe had done this for centuries. They cut ice from their own lakes, and kept it in special buildings underground. But nobody had thought of selling it abroad until eighteen oh six, when a young man from Boston, called Frederic Tudor, decided to send a ship full of ice to the Caribbean.
L: People thought he was mad. No shipping company would agree to carry the ice, because they were afraid that melting water would damage the ship, and so Tudor had to buy his own. And that first voyage was not a success. Most of the ice arrived in good condition, but there was no building in which to store it, and the local people had no idea what to do with it. Tudor lost a great deal of money, and later he even spent some time in prison because of his debts.
L: But he didn't give up. He made two important discoveries. The first concerned the material that was packed around the blocks. He tried straw, and he tried rice, but what worked best was sawdust, which is, of course, a waste product. The sawmills of New England were only too happy to give it away.
L: His second discovery was about customers. He realised that people would not pay for something they had never tried. So he gave ice away, free of charge, to people who ran bars, and he taught them how to make cold drinks. Within a year, their customers were demanding them. He also persuaded hospitals that ice could be used to treat patients with a fever, which gave the product a more serious image.
L: The next step was technology. In the early days, ice was cut by hand, with saws, and the blocks were all different shapes. That meant they didn't fit together well, and air got between them, so they melted. Then, in eighteen twenty-five, one of Tudor's suppliers, Nathaniel Wyeth, invented a sort of plough, with two parallel blades, which was pulled across the frozen lake by a horse. This produced blocks that were perfectly square. Production tripled, and the cost of labour fell dramatically.
L: In eighteen thirty-three, Tudor made his most famous shipment. He sent a hundred and eighty tons of ice to Calcutta, in India. The voyage took four months, and the ship crossed the equator twice, and yet more than half of the ice survived. The British community there was so delighted that they built a special ice house, and paid for it themselves.
L: By the middle of the century, the trade was worth a fortune. Ice changed what people ate. Before that time, fresh meat could only be sold close to where the animals were killed. Now it could travel hundreds of miles by train. Fishing boats could stay at sea for longer, and in the cities people began to eat fruit out of season.
L: So, what brought it to an end? Two things. One was, naturally, competition. From the eighteen seventies, factories were able to make ice artificially, and although this was expensive at first, the price soon came down. But the other reason is often overlooked, and that was pollution. As the towns grew, the lakes and rivers near them became dirty, and there were several cases of disease that were traced back to natural ice. The public lost confidence, and by the nineteen thirties the industry had disappeared.
L: What remains? Well, very little that you can see. A few old ice houses have been turned into museums. But I'd argue that the real legacy is our expectation, that food should be fresh and drinks should be cold, whatever the climate. That idea was created not by the refrigerator, but by the men who cut ice from frozen lakes.
L: Now, next week, we'll turn to...
N: That is the end of part four.
`,
groups: [
{ t: 'gap', tag: 'notes', lim: 'ONE WORD ONLY', title: 'The international ice trade', text: `
## Early history
- Rich European families kept ice from their lakes in buildings that were [[31]]
- 1806: Frederic Tudor sent ice to the Caribbean
- He had to buy a [[32]] because no company would help him
- He lost money and was sent to [[33]]
## Tudor's discoveries
- The best packing material was [[34]]
- He gave free ice to owners of [[35]]
- Hospitals used ice for patients who had a [[36]]
## Technology and growth
- 1825: Wyeth's invention was pulled by a [[37]] and cut square blocks
- 1833: ice was sent to India; over half of it survived
- Fresh [[38]] could now be transported long distances by train
## End of the trade
- Ice was made in [[39]] from the 1870s
- Natural ice was linked to disease because of [[40]]`,
a: { 31: ['underground'], 32: ['ship'], 33: ['prison'], 34: ['sawdust'], 35: ['bars'], 36: ['fever'], 37: ['horse'], 38: ['meat'], 39: ['factories'], 40: ['pollution'] },
ex: { 31: '"Special buildings underground".', 32: '"Tudor had to buy his own" cümləsində "own" əvvəl deyilən ship sözünə işarədir.', 33: '"Spent some time in prison because of his debts".', 34: 'Straw və rice sınaqdır, "what worked best was sawdust".', 35: '"People who ran bars" = owners of bars. Cəm şəkilçisini (-s) unutma.', 36: '"Treat patients with a fever".', 37: '"Pulled across the frozen lake by a horse".', 38: '"Fresh meat... Now it could travel hundreds of miles by train".', 39: '"Factories were able to make ice artificially". Cəm formada yazılmalıdır.', 40: '"The other reason... was pollution". Dirty sözü eşidilir, amma boşluq isim tələb edir.' } }
]
}
]
};
