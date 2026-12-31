const C = s => s.trim().split(/\n\s*\n/).map((b, i) => { const L = b.split('\n').map(x => x.trim()), m = L.find(x => x.startsWith('= ')), [t, p, ...f] = L.filter(x => x !== m); return { id: 's' + (i + 1), t, p: p.split('; '), f, ...(m ? { model: m.slice(2) } : {}) }; });
const P = s => s.trim().split('\n').map(l => { const [t, q] = l.split(' | '); return [t, q.split(/(?<=\?) /)]; });

export const part1 = P(`
Cooking | Can you cook? Who does the cooking in your home? What did you learn to cook first? Would you like to take a cooking course?
Coffee and tea | Do you prefer coffee or tea? When do you usually drink it? Is it popular in your country to meet in a café? Did your parents let you drink coffee as a child?
Walking | Do you walk a lot? Where do you like to walk? Do you prefer to walk alone or with someone? Is your town a good place for walking?
Computers | How often do you use a computer? What do you use it for most? When did you use one for the first time? What would you do if yours broke?
Email and messages | Do you prefer to write messages or to call? How quickly do you answer messages? Do you ever write letters by hand? Is it polite to use a phone during a meal?
Swimming | Can you swim? Where did you learn? Do you prefer a pool or the sea? Should all children learn to swim?
Neighbours | Do you know your neighbours? What makes a good neighbour? Have you ever helped a neighbour? Would you like to live without neighbours?
Teachers | Who was your favourite teacher? Were your teachers strict? Do you still see any of them? Would you like to be a teacher?
Cars | Can you drive? What kind of car do you like? Do you like long journeys by car? Do most people in your town own a car?
Bicycles | Do you have a bicycle? When did you learn to ride one? Is it safe to cycle in your town? Will more people cycle in the future?
The sea | Have you ever been to the sea? What do you like to do there? Would you like to live near it? Are there beautiful beaches in your country?
Mountains | Do you like mountains? Are there any near your home? Have you ever climbed one? Do you prefer mountains or the beach?
Rain | Do you like rainy days? What do you do when it rains? Does it rain a lot in your country? Has the rain ever changed your plans?
Seasons | Which season do you like best? How does the weather change during the year in your country? What do you do in winter? Do you feel different in different seasons?
Stars and the sky | Do you ever look at the stars? Can you see them well where you live? Did you learn about the planets at school? Would you like to travel into space?
News | How do you follow the news? Do you read a newspaper? What kind of news interests you? Do you talk about the news with friends?
Money | Did you get pocket money as a child? Are you good at saving? Do you prefer to pay with cash or by card? What do you spend most of your money on?
Advertisements | Where do you see most advertisements? Do you ever buy things because of them? Is there one that you remember? Do they annoy you?
Dancing | Do you like dancing? Have you ever had dancing lessons? Is there a traditional dance in your country? Do people dance at parties where you live?
Singing | Do you like to sing? Did you sing at school? Do you know any songs in English? Is singing popular in your country?
Patience | Are you a patient person? What makes you lose your patience? Were you patient as a child? Is it easier to be patient at work or at home?
Memory | Do you have a good memory? What do you find hard to remember? Do you write things down? What did you have to learn by heart at school?
Laughing | What makes you laugh? Do you like funny films? Who in your family makes jokes? Is it important to laugh every day?
Names | Who chose your name? Does it have a meaning? Are there names that are common in your family? Would you ever change your name?
Shoes | How many pairs of shoes do you have? Do you buy shoes online? Do you prefer comfortable shoes or beautiful ones? Have you ever bought shoes that you never wore?
Bags | What do you usually carry in your bag? Do you change your bag often? Have you ever lost one? What do you look for when you buy a bag?
Keys | Do you always carry keys with you? Have you ever lost them? Where do you keep them at home? Would you like to open your door with your phone?
Evenings | What do you usually do in the evening? Do you prefer to stay at home or to go out? Has this changed since you were younger? What will you do this evening?
Weekends | What do you do at the weekend? Did you do anything special last weekend? Do you prefer a quiet weekend or a busy one? Is one weekend long enough to rest?
Plans | Do you like to plan things? Do you use a calendar? What do you do when a plan fails? Do you have any plans for next year?
`);

export const cards = C(`
Describe an old object that your family has kept for a long time
what the object is; where it came from; how it has been used; and explain why your family has kept it
= I'd like to talk about a copper samovar that belongs to my grandmother. If you've never seen one, it's a sort of big kettle with a tap, and you heat the water with charcoal. It must be at least eighty years old. As far as I know, her father bought it at a market when he got married, and it was more or less the most expensive thing they owned. In those days it was used every single day, because tea was what held the family together. Nowadays, to be honest, we've got an electric kettle that does the job in two minutes, so the samovar only comes out on special occasions, like New Year or when somebody comes home after a long time. My uncle carries it into the garden, and there's always an argument about who's allowed to light it. What I like is that it slows everybody down. You can't hurry it, so people sit and talk. As for why we've kept it, I suppose it's not worth much money. There's a dent in the side, and the handle's been repaired at least twice. But my grandmother remembers which child made the dent, and that child is now sixty. So it's a bit like a photo album, only one that you can drink from. I'd be really upset if anyone ever sold it.
Why do people keep things that they no longer use?
Are old objects made better than modern ones?
Should museums show the things of ordinary people?
Do young people care about family history?

Describe a skill that you learned from an older person
what the skill is; who taught you; how you learned it; and explain how useful it has been to you
= The skill I've chosen is repairing things with my hands, or basic woodwork, I suppose you'd call it. I learned it from my grandfather when I was about eleven. He had a tiny workshop behind the house, and during the summer holidays I used to sit there because it was the coolest place in the garden. At first he didn't really teach me anything. He just let me hold the torch and pass him the tools. Then one day a chair broke, and he said, right, this one's yours. I made a complete mess of it. I cut one leg too short, and then I tried to fix it by cutting the other three, so in the end we had a very low chair. He didn't laugh, well, not much, and he showed me how to measure twice before I cut once. I've used that sentence ever since, and not only for wood. As for how useful it's been, I've probably saved quite a bit of money, because I repair my own shelves and I've put together all the furniture in my flat. But the main thing is that I'm not afraid of trying. When something breaks, most of my friends look for a new one. I look for a screwdriver. I think that's really what he wanted to teach me.
What can young people learn from older people?
Which skills are disappearing today?
Can everything be learned from videos?
Do older people learn new skills in the same way as children?

Describe a time when you had to learn something quickly
what you had to learn; why you had to learn it; how you did it; and explain how you felt about it
= This happened about two years ago, when I had to give a presentation using a program that I'd never opened before. A classmate who was supposed to do it fell ill, and I found out on a Wednesday afternoon that I'd be speaking on Friday morning. So I basically had a day and a half. The first thing I did was panic, which cost me about an hour. Then I wrote down the five things I really needed to be able to do, and I ignored everything else. I think that was the key. If I'd tried to learn the whole program I'd never have managed. I watched a couple of short videos, but I stopped each one after a minute and tried it myself, and whenever I got stuck I called a friend who knows about these things. By midnight on Thursday I had something that looked fairly decent. On the day itself one of the graphs didn't open, so I just described it, and funnily enough that was the part people asked about afterwards. How did I feel? Exhausted, obviously, but also quite proud. It showed me that a deadline can be useful, and that you can learn a surprising amount if you know exactly what you need it for. I wouldn't want to do it every week, though.
Is it better to learn quickly or slowly?
Why do some people learn faster than others?
Does stress help people to learn?
How has the internet changed the way people learn?

Describe a crowded place that you have been to
where it was; when you went there; why it was so crowded; and explain how you felt there
= I'm going to describe a bazaar in the city where I grew up, and in particular the day before New Year. It's a covered market, quite old, with narrow lanes, and on a normal morning it's busy but pleasant. On that day, however, the entire city seems to remember at the same moment that it hasn't bought any fruit. I went there last year with my mother, which was a mistake, because she knows everybody. We needed about ten things, and it took us three hours. There were people carrying trees over their heads, men pushing carts and shouting that you should mind your back, and a queue for walnuts that went all the way round the corner. At one point I couldn't actually move in any direction, I was just carried along. I have mixed feelings about it, to tell you the truth. I'm not very good in crowds, I start to look for the exit, and I was worried about my phone. On the other hand, there was something wonderful about it. Nobody was angry. People were tasting each other's cheese and wishing each other a good year, and it smelled of oranges. You don't get that in a supermarket. So I'd say I enjoyed it, but mostly afterwards, when I was sitting down.
Why do people like to go to crowded places?
What problems can be caused by large crowds?
Are cities becoming too crowded?
How can governments make public places safer?

Describe a time when technology did not work
what you were trying to do; what went wrong; how you dealt with it; and explain how you felt
= The best example I can think of is an online exam that I had to take from home. It was in January, it had been snowing all night, and about ten minutes after the start the internet simply went off. I had answered six questions out of forty. I remember staring at the little wheel going round and round on the screen, as if I could turn it faster by looking at it. First I did what everyone does: I switched the router off and on again. Nothing. Then I tried to use my phone, but the signal was terrible, because probably the whole street was trying to do the same. In the end I put on my coat, over my pyjamas, I'm afraid, and ran to a neighbour on the other side of the road who has a different provider. She let me sit in her kitchen, and her little boy sat next to me and watched me for an hour without saying a word. I finished with about two minutes left. At the time I was absolutely furious, mostly because it wasn't my fault. Looking back, I find it quite funny. It also made me realize how much we depend on something we never think about. Since then I always have a plan B, and I've given that neighbour a lot of chocolate.
Do people depend too much on technology?
What would happen if the internet stopped working for a week?
Should children learn how to repair devices?
Is modern technology easier to use than it was in the past?

Describe an animal that you find interesting
what the animal is; where it lives; what you know about it; and explain why you find it interesting
= I'd like to tell you about the crow, which I know isn't a very exotic choice. They live practically everywhere, including on the roof opposite my window, and that's how I became interested in them. Most people think they're just black, noisy and a bit sinister. But they're incredibly clever. I've read that they can recognize human faces and remember for years who was unkind to them, and that some of them make tools out of twigs to pull insects out of holes. What I've seen with my own eyes is that they drop walnuts on the road, wait until a car has driven over them, and then walk over and collect the pieces when the traffic lights turn red. The first time I noticed that I actually missed my bus. I think there are two reasons why they fascinate me. One is that we always look for intelligence in animals that are similar to us, like monkeys, and here's a bird with a brain the size of a nut that solves problems I'd have to think about. The other is that they've adapted to us so well. We've changed the whole landscape, and instead of disappearing they've learned how our traffic lights work. If I had more time, I'd probably sit there and take notes.
Why do people keep pets?
Should animals be kept in zoos?
What can people learn from animals?
Why are some animals in danger of dying out?

Describe a rule at school or at work that you did not like
what the rule was; why it existed; how people reacted to it; and explain why you did not like it
= At my secondary school there was a rule that we weren't allowed to stay in the classroom during the break, whatever the weather was like. Everybody had to go outside, for twenty minutes, twice a day. The idea behind it, I guess, was that we needed fresh air and exercise, and perhaps also that nothing would get broken while the teachers were drinking their coffee. In spring it was lovely, of course. In November it was awful. You had three hundred teenagers standing under one small roof, trying to keep their homework dry. People reacted in different ways. Some hid in the library, which was technically allowed if you had a book in your hand, so suddenly we had a lot of readers. Others complained, and at one point there was even a petition, and I was one of those who carried it round. It wasn't that I minded going out. What bothered me was that nobody could explain why it had to apply when it was pouring with rain. The head teacher just said that a rule is a rule. I still think that's the worst possible answer you can give to a fifteen-year-old. In the end they changed it, by the way. If it rained, we could stay inside. So I learned that it's worth asking politely, and more than once.
Why do schools need rules?
Should pupils be allowed to help make the rules?
Do people follow rules more in some countries than in others?
What happens when there are too many rules?

Describe a time when you received good service
where you were; what you needed; what the person did; and explain why you were pleased with the service
= This was in a small optician's shop near my home. I'd sat on my glasses, which is something I manage to do about once a year, and one of the arms had come off completely. I needed them the next day, and it was about five minutes before closing time on a Saturday, so I didn't have much hope. The woman in the shop looked at them, looked at me, and said that they weren't really worth repairing. I thought she was going to sell me a new pair. Instead she turned the sign on the door to closed, sat down with a tiny screwdriver, and spent about twenty minutes on them, taking a part from an old pair that somebody had left behind. When I asked what I owed her, she said nothing, just come back when you need new ones. I was really touched, and I'll tell you why. It wasn't the money, although that was nice. It was that she could have made a profit out of me, and she told me the truth instead. And from a business point of view it was brilliant, because since then I've sent my parents there, my cousin, and half of my class. A company can spend thousands on advertising and it won't have the same effect as twenty minutes of honest help.
What makes good customer service?
Is service better in small shops than in large ones?
Will machines replace people who work in shops?
Why do some people complain about service and others not?

Describe a piece of advice that you received and followed
what the advice was; who gave it to you; in what situation you received it; and explain how it helped you
= The advice was very short: start with the thing you don't want to do. It came from my older cousin, who's an engineer and probably the most organized person I know. At that time I was preparing for my final exams, and I was working all day, or so I believed. In fact I was spending hours on the subjects I liked, making beautiful notes for history in three colours, and telling everybody how busy I was. Physics was lying at the bottom of the pile. My cousin came to visit, looked at my timetable and asked when I was planning to do physics. I said, later. And she said, later is not a time. She suggested that I should do the worst subject first, for just forty minutes every morning, before I even looked at my phone. I was a bit offended, I have to admit, but I tried it. The first week was horrible. But then I noticed something interesting: when it was over, the rest of the day felt easy. And because I wasn't avoiding it any more, I stopped feeling guilty in the evenings. I passed physics with a better mark than history, which I still find slightly annoying. I use the method to this day, for phone calls, for bills, for practically everything.
Who do people usually ask for advice?
Is it better to get advice from friends or from experts?
Why do people often ignore good advice?
Can you trust advice from the internet?

Describe an outdoor activity that you enjoy
what the activity is; where you do it; who you do it with; and explain why you enjoy it
= The activity I enjoy most is hiking, and by that I don't mean anything heroic, just walking in the hills for four or five hours with a sandwich in my bag. There's an area about an hour from the city by bus, with forest at the bottom and open meadows higher up, and I try to go there every second weekend, at least from April to October. Usually I go with two friends from school. One of them wants to reach the top as fast as possible, and the other one stops at every single mushroom, so I'm normally somewhere in between, telling the first one to wait. Why do I enjoy it? Well, first of all, it's the opposite of my normal week. I sit in front of a screen a lot, and by Friday my head feels like a drawer that won't close any more. After about an hour of walking uphill, I notice that I've stopped thinking about any of it. Secondly, I like the conversations. When you walk next to somebody you don't have to look at each other, and silence isn't embarrassing, so people say things that they'd never say in a café. And finally, it's practically free, which is quite an important point if you're a student. The only thing I don't enjoy is the bus back.
Why do some people prefer indoor activities?
Do children today spend enough time outside?
How can cities encourage people to be more active?
Are outdoor activities good for the mind as well as the body?

Describe a time when you worked in a group
what the group had to do; who was in it; what your part was; and explain whether the group worked well
What makes a good team?
Is it better to work alone or in a group?
What should a team do when its members disagree?
Do schools prepare pupils well for working in teams?

Describe a time when you were surprised
where you were; what happened; who was with you; and explain how you reacted
Do people like surprises?
Is it a good idea to give surprise parties?
Why do some people want to know everything in advance?
Can a surprise be harmful?

Describe a time when you lost something important
what you lost; where and when you lost it; what you did to find it; and explain how you felt
What kinds of things do people lose most often?
Can technology help people to find lost things?
What would you do if you found some money in the street?
Do people take less care of their things than in the past?

Describe a time when you had to be patient
what the situation was; how long it took; what you did in the meantime; and explain how you felt about it
Are people less patient today than in the past?
In which jobs is patience important?
How can children learn to be patient?
Does technology make people impatient?

Describe a time when you spoke to a large group of people
who the people were; what you spoke about; how you prepared; and explain how you felt afterwards
Why are many people afraid of speaking in public?
Should children learn to give presentations at school?
What makes a good speaker?
Is it more important what is said or how it is said?

Describe a time when you moved to a new home or a new school
when you moved; why you moved; what was different; and explain how you felt about the change
Why do people move more often today?
Is it easier for children or for adults to get used to a new place?
What are the advantages of staying in one place?
How can people make friends in a new town?

Describe a time when somebody told you the truth although it was unpleasant
who told you; what the truth was; how you reacted; and explain why it was good to know it
Is it always right to tell the truth?
Why do people sometimes lie?
Should doctors always tell their patients the truth?
Do people trust each other less than in the past?

Describe a time when you shared something with others
what you shared; who you shared it with; why you shared it; and explain how you felt about it
How can parents teach their children to share?
What do people share today that they did not share in the past?
What are the advantages of sharing cars or tools?
Do people share too much on the internet?

Describe a time when you changed your opinion
what your opinion was before; what made you change it; when it happened; and explain how you feel about it now
Why do people find it difficult to change their opinions?
Is it a sign of weakness to change one's mind?
What influences the opinions of young people?
Should politicians be allowed to change their opinions?

Describe a time when you stayed up very late
when it was; what you were doing; who you were with; and explain how you felt the next day
How much sleep do people need?
Why do many people sleep too little today?
Are some people better at working at night?
Should shops be open at night?

Describe a time when you got lost
where you were; how you got lost; how you found your way; and explain what you learned from it
Can people still read maps?
What are the disadvantages of finding the way with a phone?
Are some people better at finding their way than others?
Is getting lost sometimes a good thing?

Describe a time when you had to follow instructions
what the instructions were for; whether they were easy to follow; what the result was; and explain how you felt about it
Why do many people not read instructions?
Are videos better than written instructions?
In which jobs is it important to follow instructions exactly?
Should children always do what they are told?

Describe a time when you were very busy
when it was; what you had to do; how you managed it; and explain how you felt
Why do people today feel busier than in the past?
How can people organize their time better?
Is it good for children to have many activities after school?
Do some people pretend to be busy?

Describe a time when you repaired something
what was broken; how you repaired it; whether anyone helped you; and explain how you felt afterwards
Why do people throw things away instead of repairing them?
Should companies make products that are easier to repair?
Should pupils learn practical skills at school?
Is it always cheaper to repair something?

Describe a meal that you will always remember
where you had it; who you were with; what you ate; and explain why you remember it
How important is it for families to eat together?
How have eating habits changed in your country?
Why do people like to try food from other countries?
Is eating out becoming too expensive?

Describe a dish that is typical of your country
what it is; what it is made of; when people eat it; and explain what you think of it
Do young people still know how to cook traditional dishes?
Why is food an important part of culture?
Is traditional food healthier than modern food?
Will people cook less in the future?

Describe a market that you have visited
where it is; what is sold there; who you went with; and explain what you liked about it
Why do people like to shop at markets?
Will markets disappear one day?
Is it right to bargain over prices?
How has shopping changed in your country?

Describe a library or a bookshop that you know
where it is; what it looks like; what you do there; and explain what you think of it
Do we still need libraries?
Do people read less than in the past?
Are printed books better than electronic ones?
How can parents encourage their children to read?

Describe a historical place that you have visited
where it is; what happened there; what you saw; and explain what you felt when you were there
Why is it important to protect old buildings?
Should visitors have to pay to see historical places?
How should history be taught at school?
Can tourism damage historical places?

Describe a village or a small town that you know
where it is; what it looks like; what people do there; and explain whether you would like to live there
Why do young people leave small towns?
What are the advantages of life in the country?
How could governments help small towns?
Are people in villages friendlier than people in cities?

Describe a street that you know well
where it is; what can be found there; how it has changed; and explain how you feel about it
How do streets change over time?
Should some streets be closed to cars?
What makes a street pleasant to walk in?
Are small shops disappearing?

Describe a hotel or another place where you stayed on a trip
where it was; how long you stayed; what it was like; and explain whether you would go there again
What do people expect from a good hotel?
Is it better to stay with local people than in a hotel?
How does tourism change a place?
Will people travel more or less in the future?

Describe a place where you can listen to music
where it is; what kind of music is played; who goes there; and explain why you like it
How has the way people listen to music changed?
Should all children learn a musical instrument?
Why is music important at celebrations?
Does music help people to work better?

Describe a place that you would like to see but have not yet visited
where it is; how you heard about it; what you would do there; and explain why you want to go there
Why do people want to visit distant places?
Do pictures on the internet influence where people travel?
Is it necessary to travel in order to understand the world?
What are the disadvantages of cheap flights?

Describe a person who has an interesting job
who the person is; what he or she does; how he or she got the job; and explain why you think the job is interesting
What makes a job interesting?
Is it more important to enjoy a job or to earn a lot of money?
Which jobs will disappear in the future?
Should young people follow their parents' profession?

Describe a neighbour whom you like
who the neighbour is; how you met; what you do together; and explain why you like him or her
What makes a good neighbour?
Do people know their neighbours less well than in the past?
What problems can there be between neighbours?
Is it easier to know one's neighbours in a village?

Describe a person who always seems to be happy
who the person is; how you know him or her; what he or she does; and explain why you think this person is happy
Can people learn to be happy?
Are people in rich countries happier?
Does work make people happy?
Were people happier in the past?

Describe a child whom you know
who the child is; how often you see him or her; what the child likes to do; and explain what you like about him or her
Do children today have more freedom than their parents had?
How much time should parents spend with their children?
What can adults learn from children?
Should children help with the housework?

Describe a person who is good at explaining things
who the person is; what he or she explained to you; how he or she did it; and explain why it was easy to understand
What makes something easy to understand?
Do experts always explain things well?
Is explaining something a good way to learn it?
Will computers become better teachers than people?

Describe an artist, a writer or a musician whom you admire
who the person is; what he or she has done; how you came across his or her work; and explain why you admire this person
Is talent more important than hard work?
Should the state support artists?
Can art change society?
Do artists earn enough money?

Describe a sportsman or sportswoman whom you admire
who the person is; which sport he or she does; what he or she has achieved; and explain why you admire this person
Do sports stars earn too much?
Are famous sportsmen and sportswomen good examples for the young?
Why do people enjoy watching sport together?
Should schools give more time to sport?

Describe a person whom you met only once but remember well
who the person was; where you met; what you talked about; and explain why you remember this person
How important is a first impression?
Is it easy to talk to strangers in your country?
Why do people sometimes tell strangers personal things?
Is it better to meet people face to face than online?

Describe a scientific discovery or an invention that has changed people's lives
what it is; when it was made; how it is used; and explain why you think it is important
What qualities does an inventor need?
Which invention could people live without?
Should science be controlled by governments?
What would you like someone to invent?

Describe a game that you like to play with others
what the game is; how it is played; who you play it with; and explain why you like it
Why do adults enjoy playing games?
Are computer games bad for children?
What can children learn from games?
Is winning important?

Describe a television programme or a series that you like
what it is about; how you found out about it; when you watch it; and explain why you like it
Why are series so popular today?
Do people watch too much television?
Can people learn a language by watching series?
How has television changed in recent years?

Describe a documentary or a video from which you learned something
what it was about; where you watched it; what you learned; and explain why it interested you
Can videos replace books?
How do people know whether a video tells the truth?
Should documentaries be shown at school?
Why do some people make videos for others?

Describe a poem, a saying or a sentence that you like
what it is; where you heard or read it; what it means; and explain why it is important to you
Do people still read poetry?
Why do families have their own sayings?
Should pupils learn poems by heart?
How does a language change over time?

Describe a letter, an email or a message that was important to you
who sent it; when you received it; what it said; and explain why it was important
Will people still write letters in the future?
What is the difference between a message and a conversation?
Why do misunderstandings happen in messages?
Should letters of famous people be published?

Describe an advertisement that you remember
what it was for; where you saw it; what happened in it; and explain why you remember it
What makes an advertisement successful?
Should advertising for children be forbidden?
Do people buy things that they do not need because of advertising?
How will advertising change in the future?

Describe a piece of furniture that you own or would like to own
what it is; what it looks like; how you got it or could get it; and explain why you like it
Do people care too much about how their homes look?
Is expensive furniture always better?
Why do some people like old furniture?
How will homes look in the future?

Describe something that you made yourself
what you made; how you made it; how long it took; and explain how you felt about it
Why do people like things that are made by hand?
Should children learn to make things at school?
Are traditional crafts dying out?
Is it cheaper to make things yourself?

Describe something that you saved money for
what it was; how long it took; how you saved the money; and explain how you felt when you got it
Is it easy for young people to save money?
Should parents give their children pocket money?
Why do some people spend more than they earn?
Is it better to spend money on things or on experiences?

Describe something that you do not have time for but would like to do
what it is; why you do not have time for it; when you might do it; and explain why you would like to do it
Do people have more free time today than in the past?
How do people waste time?
Will machines give us more free time?
Why do some people work even during their holidays?

Describe a school trip or an excursion that you remember
where you went; what you did there; who you went with; and explain why you remember it
What can pupils learn outside the classroom?
Should school trips be free?
What are the risks of a school trip?
How do children learn best?

Describe an exam or a test that was difficult for you
what it was; how you prepared for it; what was difficult about it; and explain what you learned from it
Are exams a fair way to judge people?
How does stress affect students?
Should there be fewer exams at school?
What can students do to stay calm before an exam?

Describe a new thing that has been built in your town
what it is; where it is; why it was built; and explain what people think of it
Who should decide what is built in a city?
Are modern buildings as beautiful as old ones?
What do cities need more of today?
How will cities change in the next fifty years?

Describe a time when you complained about something
what it was; who you complained to; what the result was; and explain how you felt about it
Do people in your country complain a lot?
What is a polite way to complain?
Why do some people never complain?
Do complaints on the internet help other customers?

Describe a time when you enjoyed bad weather
what the weather was like; where you were; what you did; and explain why you enjoyed it
How does the weather affect people's feelings?
Has the climate in your country changed?
How do farmers depend on the weather?
Should people pay more attention to climate change?

Describe a time when you helped to organize something
what it was; who worked with you; what you did; and explain whether it was a success
What qualities does an organizer need?
Why do events sometimes go wrong?
Is it better when one person makes all the decisions?
Do people enjoy small events more than large ones?

Describe a time when you were proud of someone else
who the person was; what he or she did; how you found out about it; and explain why you were proud
How do parents show that they are proud of their children?
Should children be praised for everything they do?
Is it good to be proud of one's country?
Why are some people jealous of the success of others?
`);
export const discuss = [['Friendship', 'Do you think friendship has changed because of the internet?'], ['Food', 'Why do people eat less traditional food than in the past?'], ['Advertising', 'How does advertising influence what people buy?'], ['Law', 'Why do some people break the law although they know the punishment?'], ['Science', 'Should governments spend more money on scientific research?'], ['Art', 'Why is art important for a society?'], ['Sport', 'What can children learn from competitive sport?'], ['Older people', 'How are older people treated in your country?'], ['Language', 'Is it a problem that so many languages are disappearing?'], ['Free time', 'Do people use their free time well?'], ['Tourism', 'Does tourism do more good or more harm to a place?'], ['Leadership', 'Are good leaders born or made?'], ['Housing', 'Why is it so difficult for young people to buy a home?'], ['Artificial intelligence', 'Which jobs should never be done by machines?'], ['History', 'Why should young people learn about the past?'], ['Fashion', 'Do people pay too much attention to clothes?']];
