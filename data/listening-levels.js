export default [
{ id: 'LA1', title: 'A new flat', level: 'A1', parts: [{ title: 'Anna yeni mənzili haqqında danışır', speed: 0.82, voices: { A: 'bf_emma', B: 'bm_george' }, names: { A: 'Anna', B: 'Ben' }, script: `
B: Hi, Anna. How is your new flat?
A: It's great, thank you. It's small, but I like it.
B: How many rooms are there?
A: There are three rooms. There's a kitchen, a bedroom and a living room.
B: Is there a garden?
A: No, there isn't. But there's a big park near my house. I go there every morning.
B: And where is it? Is it near your work?
A: No, it isn't. I go to work by bus. It takes twenty minutes.
B: Is it expensive?
A: No, it's six hundred pounds a month.
B: That's good. Can I come and see it on Sunday?
A: Yes, of course. Come at four o'clock. We can have tea and cake.
`, groups: [{ t: 'gap', tag: 'notes', lim: 'ONE WORD AND/OR A NUMBER', title: "Anna's flat", text: `
- Number of rooms: [[1]]
- Near the flat: a big [[2]]
- Anna goes to work by [[3]]
- Rent: £[[4]] a month
- Ben visits on [[5]] at four o'clock`, a: { 1: ['3', 'three'], 2: ['park'], 3: ['bus'], 4: ['600'], 5: ['Sunday'] }, ex: { 1: '"There are three rooms".', 2: 'Garden yoxdur, amma "a big park" var.', 3: '"By bus" = avtobusla.', 4: '"Six hundred pounds".', 5: '"On Sunday".' } }] }] },
{ id: 'LA2', title: 'A lost bag', level: 'A2', parts: [{ title: 'Qatar stansiyasında itmiş çanta', speed: 0.88, voices: { W: 'bf_alice', M: 'bm_fable' }, names: { W: 'Passenger', M: 'Officer' }, script: `
M: Good afternoon. Can I help you?
W: Yes, please. I left my bag on the train this morning.
M: I'm sorry to hear that. Which train did you take?
W: The nine fifteen from Oxford to London.
M: And what does the bag look like?
W: It's a small brown bag. It's made of leather, and it has a red label on it.
M: What was in it?
W: My laptop wasn't in it, luckily. But there was a pair of glasses, a book, and my house keys.
M: I see. Where were you sitting?
W: I was in the second carriage, next to the window. I put the bag under the seat, and then I fell asleep.
M: Don't worry, it happens a lot. We've had two bags today, but one is black and the other is too big. I'll call the station in Oxford, because the train has gone back there.
W: Thank you. When will you know?
M: Probably this evening. If we find it, I'll send you a message. You can pick it up tomorrow.
`, groups: [{ t: 'mcq', tag: 'mcq', items: [
{ n: 1, q: 'What time was the train?', o: ['8.50', '9.15', '9.50'], a: 'B', ex: '"Nine fifteen" = 9.15. Fifteen və fifty vurğusu fərqlidir.' },
{ n: 2, q: 'What does the bag look like?', o: ['small and brown', 'big and black', 'small and red'], a: 'A', ex: 'Red yalnız etiketdir (label).' },
{ n: 3, q: 'What was NOT in the bag?', o: ['keys', 'a laptop', 'glasses'], a: 'B', ex: '"My laptop wasn\'t in it, luckily".' },
{ n: 4, q: 'Where did she put the bag?', o: ['next to the window', 'on the seat', 'under the seat'], a: 'C', ex: 'Pəncərənin yanında özü oturub, çanta "under the seat".' },
{ n: 5, q: 'What will the officer do next?', o: ['phone another station', 'send her the bag', 'look on the train'], a: 'A', ex: '"I\'ll call the station in Oxford".' } ] }] }] },
{ id: 'LB1', title: 'Learning to drive', level: 'B1', parts: [{ title: 'Podkast: 40 yaşında sürücülük', speed: 0.93, voices: { M: 'bm_george' }, names: { M: 'Mark' }, script: `
M: Most of my friends learned to drive when they were eighteen. I didn't. I lived in a big city, I didn't need a car, and to be honest, I was scared of it. Then, two years ago, my wife and I moved to a village, and suddenly I needed one. The nearest shop is six kilometres away, and there's only one bus a day.
M: So, at the age of forty-one, I had my first lesson. My teacher was half my age. I expected her to laugh at me, but she was wonderful. She said that older learners are often better, because they're more careful. The trouble is, they also think too much.
M: And she was right. I failed my first test, and it wasn't because of a mistake. I drove so slowly that the examiner said I was a danger to other people.
M: The second time, I tried something different. I talked to myself. I said everything out loud: check the mirror, slow down, look right. The examiner must have thought I was mad, but it stopped me from worrying, and I passed.
M: Do I enjoy driving now? Not really. But what I do enjoy is the feeling that I did something I'd been afraid of for more than twenty years. If there's something like that in your life, my advice is simple. Don't wait until you stop being afraid. Start, and the fear will get smaller.
`, groups: [{ t: 'mcq', tag: 'mcq', items: [
{ n: 1, q: 'Why did Mark decide to learn to drive?', o: ['He changed his job.', 'He moved to the countryside.', 'His wife asked him to.'], a: 'B', ex: '"We moved to a village" = countryside.' },
{ n: 2, q: 'What did his teacher say about older learners?', o: ['They are too confident.', 'They are more careful.', 'They learn more slowly.'], a: 'B', ex: '"They\'re more careful... they also think too much".' },
{ n: 3, q: 'Why did he fail the first test?', o: ['He drove too slowly.', 'He made a serious mistake.', 'He did not look in the mirror.'], a: 'A', ex: '"It wasn\'t because of a mistake. I drove so slowly..."' },
{ n: 4, q: 'What helped him to pass?', o: ['taking more lessons', 'speaking aloud while driving', 'having a different examiner'], a: 'B', ex: '"Said everything out loud" = speaking aloud.' },
{ n: 5, q: 'What is his main message?', o: ['Everyone should learn to drive.', 'Learn while you are young.', 'Begin even if you are afraid.'], a: 'C', ex: '"Don\'t wait until you stop being afraid. Start".' } ] }] }] },
{ id: 'LB2', title: 'Working four days', level: 'B2', parts: [{ title: 'Müsahibə: dörd günlük iş həftəsi', speed: 0.96, voices: { A: 'bf_isabella', B: 'am_michael' }, names: { A: 'Interviewer', B: 'Daniel Cole' }, script: `
A: Daniel, your company moved to a four-day week last year, with no cut in pay. What made you decide to do it?
B: It wasn't generosity, I can tell you that. We were losing good engineers to bigger firms, and we couldn't match their salaries. So we asked ourselves what we could offer that they couldn't, and the answer was time.
A: And did it work?
B: Eventually. The first two months were a disaster, frankly. We'd simply taken five days of work and squeezed it into four. People were exhausted, and a couple of them asked to go back to the old system.
A: So what changed?
B: We looked at how we were actually spending our time, and it was embarrassing. The average person was in meetings for eleven hours a week. We cut that to three. We also introduced quiet mornings, when nobody's allowed to send messages before noon unless there's an emergency.
A: And how have your customers reacted?
B: That was my biggest worry. In fact, hardly anyone noticed, because we split the staff into two groups, so there's always somebody in the office from Monday to Friday.
A: What about the results?
B: Output is more or less the same as before, so I can't claim, as some companies do, that we've become more productive. But the number of people leaving has fallen by two thirds, and when you think about what it costs to replace an engineer, that's a huge saving.
A: Would you recommend it to everyone?
B: Not without hesitation. If you run a hospital or a restaurant, it's a completely different calculation. And even for a company like ours, if you're not prepared to change the way you work, then I'd say, don't bother.
`, groups: [
{ t: 'mcq', tag: 'mcq', items: [
{ n: 1, q: 'Why did the company introduce a four-day week?', o: ['to save money on salaries', 'to keep skilled staff', 'because the workers demanded it'], a: 'B', ex: '"We were losing good engineers".' },
{ n: 2, q: 'What was the problem at first?', o: ['Staff had the same amount of work in less time.', 'Customers complained.', 'Managers did not support the idea.'], a: 'A', ex: '"Taken five days of work and squeezed it into four".' },
{ n: 3, q: 'What does Daniel say about productivity?', o: ['It has risen.', 'It has fallen.', 'It has hardly changed.'], a: 'C', ex: '"Output is more or less the same as before".' },
{ n: 4, q: 'What is Daniel\'s opinion of the four-day week for other companies?', o: ['It suits every business.', 'It only works if working methods change.', 'It is best for hospitals.'], a: 'B', ex: '"If you\'re not prepared to change the way you work... don\'t bother".' } ] },
{ t: 'gap', tag: 'notes', lim: 'ONE WORD AND/OR A NUMBER', title: 'Changes made', text: `
- Time spent in [[5]] was cut from 11 to 3 hours a week
- No messages before [[6]] except in an [[7]]
- Staff were divided into two [[8]]`, a: { 5: ['meetings'], 6: ['noon', '12'], 7: ['emergency'], 8: ['groups'] }, ex: { 5: '"In meetings for eleven hours".', 6: '"Before noon".', 7: '"Unless there\'s an emergency": unless = except.', 8: '"Split the staff into two groups": split = divided.' } }] }] },
{ id: 'LC1', title: 'The myth of multitasking', level: 'C1', parts: [{ title: 'Mühazirə: eyni anda çox iş görmək', speed: 1.02, voices: { L: 'bm_daniel' }, names: { L: 'Lecturer' }, script: `
L: Ask a room full of students whether they're good at multitasking, and most of the hands will go up. Ask them to prove it, however, and a rather different picture emerges.
L: Strictly speaking, what we call multitasking hardly exists. With the exception of highly automatic activities, such as walking, the brain does not perform two demanding tasks at once. What it does is switch between them, often so rapidly that we fail to notice. And every switch carries a cost. It may amount to no more than a few tenths of a second, but over the course of a day these add up to a considerable loss.
L: More troubling still is what researchers refer to as attention residue. When you break off from an essay to glance at a message, part of your mind stays with the message long after you've returned to the essay. You may be looking at the page, but you're not entirely there.
L: One might suppose that those who multitask constantly would at least get better at it. The evidence suggests otherwise. In one widely cited experiment, heavy media multitaskers were compared with people who rarely did several things at once. The former turned out to be worse at ignoring irrelevant information, and, ironically, worse at switching between tasks. It should be said, though, that later attempts to repeat these findings have produced mixed results, and it's not clear which is the cause and which the effect. It may simply be that people who are easily distracted are drawn to multitasking in the first place.
L: What's beyond dispute is that we're poor judges of our own performance. Those who rate their abilities most highly tend, on the whole, to be the ones who do worst. So the next time you're tempted to answer emails during a lecture, and I say this without wishing to offend anybody, you might bear in mind that the feeling of efficiency is not the same thing as efficiency itself.
`, groups: [
{ t: 'gap', tag: 'notes', lim: 'ONE WORD ONLY', title: 'Multitasking', text: `
- Only [[1]] activities, e.g. walking, can really be done together with others
- The brain does not do two tasks at once; it [[2]] between them
- After an interruption, some attention remains: this is called attention [[3]]
- Heavy multitaskers were worse at ignoring [[4]] information
- Attempts to repeat the study have had [[5]] results`, a: { 1: ['automatic'], 2: ['switches'], 3: ['residue'], 4: ['irrelevant'], 5: ['mixed'] }, ex: { 1: '"With the exception of highly automatic activities".', 2: 'Eşidilən "switch", amma "it" ilə -es lazımdır: switches. Qrammatikanı yoxla.', 3: '"Attention residue".', 4: '"Worse at ignoring irrelevant information".', 5: '"Have produced mixed results".' } },
{ t: 'mcq', tag: 'mcq', items: [
{ n: 6, q: 'What does the speaker say about the relationship between distraction and multitasking?', o: ['Multitasking clearly causes distraction.', 'It is uncertain which one leads to the other.', 'There is no connection between them.'], a: 'B', ex: '"It\'s not clear which is the cause and which the effect".' },
{ n: 7, q: 'People who believe they multitask well', o: ['are usually right.', 'improve with practice.', 'often perform badly.'], a: 'C', ex: '"Those who rate their abilities most highly tend... to be the ones who do worst".' } ] }] }] }
];
