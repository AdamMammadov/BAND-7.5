const C = s => s.trim().split(/\n\s*\n/).map((b, i) => { const [t, p, ...f] = b.split('\n').map(x => x.trim()); return { id: 'k' + (i + 1), t, p: p.split('; '), f }; });
export const part1 = [
['Work', ['What work do you do?', 'Why did you choose this kind of work?', 'What is the most difficult part of it?', 'Would you like to change your job in the future?']],
['Your neighbourhood', ['Do you like the area where you live?', 'What is there to do in the evening?', 'How well do you know your neighbours?', 'Has the area changed in recent years?']],
['Childhood', ['What did you enjoy doing as a child?', 'Did you spend a lot of time outside?', 'Who did you play with most?', 'Do you still have anything from your childhood?']],
['Shopping', ['Do you enjoy shopping?', 'Do you prefer to buy things online or in shops?', 'What was the last thing you bought?', 'Do you ever regret buying something?']],
['Sport', ['Do you do any sport?', 'Which sports are popular in your country?', 'Did you like sports lessons at school?', 'Do you prefer to watch or to take part?']],
['Films and series', ['What kind of films do you like?', 'Do you prefer to watch at home or at the cinema?', 'How often do you watch films in English?', 'Is there an actor you particularly like?']],
['Animals', ['Have you ever had a pet?', 'Which animals are common in your country?', 'Are you afraid of any animals?', 'Do you like going to zoos?']],
['Time', ['Are you usually on time?', 'Do you wear a watch?', 'How do you feel when other people are late?', 'Do you find it easy to manage your time?']],
['Photographs', ['Do you like taking photographs?', 'What do you usually take pictures of?', 'Do you print your photographs?', 'Do you like being photographed?']],
['Holidays', ['Where do you usually spend your holidays?', 'Do you prefer the sea or the mountains?', 'What did you do on your last holiday?', 'Do you like to plan your holidays in detail?']],
['Clothes', ['What kind of clothes do you usually wear?', 'Is fashion important to you?', 'Do you wear different clothes at the weekend?', 'Did you wear a uniform at school?']],
['Languages', ['Which languages do you speak?', 'How did you learn English?', 'Which other language would you like to learn?', 'Do you think it is better to learn a language in the country where it is spoken?']],
['Birthdays', ['How do people in your country celebrate birthdays?', 'What did you do on your last birthday?', 'Do you like getting presents?', 'Which birthdays are the most important?']],
['Colours', ['What is your favourite colour?', 'Which colours do you like in a room?', 'Do colours affect your mood?', 'Are there any colours that you never wear?']],
['Handwriting', ['Do you often write by hand?', 'Is your handwriting easy to read?', 'Did you learn to write neatly at school?', 'Do you think handwriting will disappear?']],
['Social media', ['Which social media do you use?', 'How much time do you spend on them?', 'Do you ever post anything yourself?', 'Have you ever stopped using them for a while?']],
['Museums and art', ['Do you like going to museums?', 'Did you visit museums as a child?', 'Is there a museum near your home?', 'Do you like to draw or paint?']],
['Plants and gardens', ['Do you have any plants at home?', 'Did you grow anything when you were a child?', 'Are there many parks where you live?', 'Would you like to have a garden?']],
['Noise', ['Is it noisy where you live?', 'Which sounds do you like?', 'Can you work when there is noise around you?', 'Do you think cities are getting noisier?']],
['Mornings', ['What time do you usually get up?', 'What do you have for breakfast?', 'Do you work better in the morning or in the evening?', 'Would you like to change your morning routine?']],
['Being alone', ['Do you like spending time alone?', 'What do you do when you are by yourself?', 'Did you like being alone as a child?', 'Do you ever eat alone in a restaurant?']],
['Maps', ['Do you often use maps?', 'Do you prefer paper maps or maps on your phone?', 'Have you ever got lost?', 'Did you learn to read a map at school?']]
];
export const cards = C(`
Describe a teacher who helped you
who the teacher was; what he or she taught; how he or she helped you; and explain why you still remember this teacher
What makes a good teacher?
Should teachers be paid according to the results of their pupils?
Will computers ever replace teachers?
Is it better to be strict or friendly in the classroom?

Describe a friend you have known for a long time
who this person is; how you met; what you do together; and explain why your friendship has lasted
Why do some friendships end?
Is it easier to make friends as a child or as an adult?
Can people be real friends if they have only met online?
How is friendship different from a relationship with a relative?

Describe an old person whom you admire
who the person is; how you know him or her; what he or she is like; and explain why you admire this person
How are older people treated in your country?
What can young people learn from older people?
Should people be allowed to work as long as they want?
How will an ageing population change society?

Describe a famous person you would like to meet
who the person is; what he or she is famous for; what you would ask; and explain why you would like to meet this person
Why are people so interested in the lives of celebrities?
Do famous people have a responsibility to behave well?
Is it easier to become famous today than in the past?
Do journalists respect the private lives of famous people?

Describe a member of your family who makes you laugh
who this person is; what he or she is like; when you usually see this person; and explain why he or she makes you laugh
Why is humour important in a family?
Do people in different countries laugh at the same things?
Is it a good idea to use humour at work?
Have families become less close than they used to be?

Describe someone you know who is good at cooking
who this person is; what he or she cooks; how he or she learned to cook; and explain what you like about his or her food
Should children learn to cook at school?
Why do many people cook less than their parents did?
How important is it to eat together as a family?
Why are cooking programmes so popular?

Describe a person who speaks a foreign language well
who the person is; which language he or she speaks; how he or she learned it; and explain why you think that he or she speaks it well
What is the best age to start learning a language?
Why do some people give up learning a language?
Will translation programs make learning languages unnecessary?
What are the advantages of speaking more than one language?

Describe a city that you have visited and would like to visit again
where it is; when you went there; what you did there; and explain why you would like to go back
What makes a city attractive to visitors?
What problems can tourism cause for a city?
Would you rather live in a big city or in a small town?
How will cities change in the next fifty years?

Describe a building that you find interesting
where it is; what it looks like; what it is used for; and explain why you find it interesting
Should old buildings be protected even if it is expensive?
What makes modern buildings different from old ones?
Who should decide what is built in a city?
Can a building influence the way people feel?

Describe a park or a garden that you like
where it is; how often you go there; what people do there; and explain why you like it
Why do people in cities need green areas?
Do children spend less time in nature than they used to?
Should people pay to enter a park?
How could cities be made greener?

Describe a place where you often go to eat or drink
where it is; who you go with; what you usually have; and explain why you like this place
Why do people like eating out?
How has the food in your country changed?
Is fast food a serious problem?
Should restaurants show how healthy their dishes are?

Describe a room in your home that you like
which room it is; what it looks like; what you do there; and explain why you like it
Do people care more about their homes than in the past?
Is it better to rent or to buy a home?
What will homes be like in the future?
Why do some people like to have few things in their homes?

Describe a place near water that you enjoyed visiting
where it was; who you were with; what you did there; and explain why you enjoyed it
Why do people like to be near water?
What are the effects of pollution on seas and rivers?
Should all children learn to swim?
Will there be a shortage of water in the future?

Describe a shop that you like
where it is; what it sells; how often you go there; and explain why you like it
Will small shops survive in the age of the internet?
Why do people buy things that they do not need?
What makes a good shop assistant?
Is it important to buy local products?

Describe a country that you would like to work in for a short time
where it is; what kind of work you would do; what you know about the country; and explain why you would like to work there
What difficulties do people face when they work abroad?
Is it good for a country when its young people go abroad?
How can people get used to a new culture?
Should companies send their employees to other countries?

Describe a journey by train or bus that you remember
where you went; who you travelled with; what you saw on the way; and explain why you remember it
Which kind of transport is the most popular in your country?
How could public transport be improved?
Will people travel more or less in the future?
Is the journey as important as the destination?

Describe a time when you arrived late
where you were going; why you were late; what happened; and explain how you felt about it
Is it always impolite to be late?
Why are some people always late?
Do people today have less time than in the past?
How can people learn to manage their time?

Describe a party or celebration that you enjoyed
what it was for; where it took place; who was there; and explain why you enjoyed it
Why do people celebrate special events?
Do people spend too much money on weddings?
How have celebrations changed in recent years?
Are national holidays important for a country?

Describe a time when you received good news
what the news was; how you heard it; who you told; and explain why it was good news for you
How do people usually share important news today?
Why is there so much bad news on television?
Do you think that people believe everything they read online?
How has the way we get news changed?

Describe a mistake that you learned something from
what the mistake was; when you made it; what happened then; and explain what you learned from it
Why are some people afraid of making mistakes?
Should schools give pupils the freedom to fail?
Do people learn more from success or from failure?
Are leaders allowed to make mistakes?

Describe a time when you had to wait for a long time
where you were; what you were waiting for; what you did while you were waiting; and explain how you felt
Are people less patient than they used to be?
Is it good to be bored sometimes?
In which situations do people have to be patient?
How has technology changed the way we wait?

Describe an important decision that you made
what the decision was; when you made it; who helped you; and explain why it was important
Is it better to decide quickly or slowly?
Should parents make decisions for their children?
Why do some people find it hard to make decisions?
Do groups make better decisions than individuals?

Describe a time when you tried something for the first time
what it was; where you did it; whether anyone helped you; and explain how you felt afterwards
Why do some people avoid trying new things?
Are young people more willing to take risks?
Should people take part in dangerous sports?
Does travelling make people more open?

Describe a time when you gave advice to someone
who the person was; what the problem was; what you said; and explain whether your advice was useful
Who do young people go to for advice?
Is it a good idea to ask for advice on the internet?
Why do people often not follow good advice?
Should people pay for professional advice?

Describe a day when the weather affected your plans
what you wanted to do; what the weather was like; what you did instead; and explain how you felt about it
Does the weather affect people's mood?
Is the climate in your country changing?
How do people prepare for extreme weather?
Which jobs depend on the weather?

Describe a time when you saw something beautiful in nature
what you saw; where you were; who was with you; and explain why it made an impression on you
Why do people like to photograph nature?
Should governments limit the number of visitors to natural areas?
Do people in cities lose their connection with nature?
What can individuals do to protect nature?

Describe a competition that you took part in
what kind of competition it was; when it took place; how well you did; and explain how you felt about it
Is competition good for children?
Why do some people want to win at any price?
Is there too much competition at work?
Which is better, competition or cooperation?

Describe a concert or a show that you went to
what it was; where it took place; who you went with; and explain what you liked or disliked about it
Why do people go to concerts when they can listen at home?
Should the government support music and theatre?
How has the way we listen to music changed?
Does every child need music lessons?

Describe an object that is important to you
what it is; how you got it; how long you have had it; and explain why it is important to you
Why do people keep old things?
Do people own too much today?
Is it better to give someone an object or an experience?
What things from today will be in museums in a hundred years?

Describe a present that you gave to someone
what it was; who you gave it to; why you chose it; and explain how the person reacted
When do people in your country give presents?
Is an expensive present always better?
Is it difficult to choose presents?
Has giving presents become too commercial?

Describe a photograph that you like
what it shows; when it was taken; where you keep it; and explain why you like it
Do people take too many photographs today?
Can a photograph change the way we think?
Should there be rules about photographing strangers?
Is photography an art?

Describe a piece of clothing that you like wearing
what it is; where you got it; when you wear it; and explain why you like it
Do clothes tell us something about a person?
Is it a good idea for schoolchildren to wear a uniform?
Why is cheap fashion a problem?
Do young people care too much about brands?

Describe an app or a website that you often use
what it is; what you use it for; how you found it; and explain why it is useful
How have apps changed daily life?
Are people too dependent on their phones?
What dangers does the internet have for children?
Do older people find it hard to use technology?

Describe something you bought that you were not happy with
what it was; where you bought it; what was wrong with it; and explain what you did about it
Do people complain enough when they are not satisfied?
Can customers trust reviews on the internet?
Why do companies make products that do not last long?
How does advertising influence what we buy?

Describe a toy or a game that you liked as a child
what it was; who gave it to you; how you played with it; and explain why you liked it
How have children's games changed?
Can children learn through playing?
Are computer games bad for children?
Do adults need to play too?

Describe a song that means a lot to you
what the song is; when you first heard it; how often you listen to it; and explain why it means a lot to you
Why does music affect our feelings?
Is traditional music still important?
Can music help people to learn?
Should music in public places be forbidden?

Describe an article or a story that you read recently
what it was about; where you read it; why you decided to read it; and explain what you thought of it
Do people read less than in the past?
Will printed newspapers disappear?
How can children be encouraged to read?
What is the difference between reading on paper and on a screen?

Describe a law that you think is good
what the law is; how you learned about it; who it helps; and explain why you think it is a good law
Why do some people break the law?
Should young people learn about the law at school?
Are strict punishments useful?
Do we have too many rules?

Describe a sport that you would like to try
what it is; where you could do it; what you would need; and explain why you would like to try it
Why is it hard for some people to do sport regularly?
Do professional sportspeople earn too much?
Should schools spend more time on sport?
What can a country gain from hosting a big sports event?

Describe a job that you think is interesting
what the job is; what people in this job do; what skills are needed; and explain why you find it interesting
What is more important, a good salary or an interesting job?
Which jobs will disappear in the future?
Should people change their job from time to time?
How can schools prepare young people for work?

Describe a goal that you would like to reach
what the goal is; when you set it; what you are doing to reach it; and explain why it is important to you
Is it good to have many goals at the same time?
Why do people often give up their goals?
Should parents set goals for their children?
How do people measure success today?

Describe a habit that you would like to change
what the habit is; how long you have had it; what you have tried; and explain why you would like to change it
Why are bad habits so hard to break?
Are habits formed mainly in childhood?
Can technology help people to form good habits?
Should the government try to change people's habits?

Describe a problem in the place where you live
what the problem is; who it affects; what has been done about it; and explain how you think it could be solved
Who should solve local problems, the state or the people who live there?
Do people help their neighbours less than in the past?
What are the main problems of big cities?
How can young people take part in local decisions?

Describe something you did to protect the environment
what you did; when you did it; whether other people joined in; and explain how you felt about it
What are the most serious environmental problems in your country?
Can one person make a difference?
Should companies pay for the pollution that they cause?
Will future generations live better than we do?
`);
