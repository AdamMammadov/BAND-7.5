/* more Part 3 questions by theme; a cue card takes its own four and six of these */
const T = s => s.trim().split(/\n\s*\n/).map(b => { const [h, ...q] = b.split('\n').map(x => x.trim()), [name, re] = h.split(' | '); return { name, re: new RegExp(re, 'i'), q }; });
export const themes = T(`
Learning and school | teacher|school|subject|exam|skill|learn|language|explain|instructions|library|book|article|documentary|discovery
How has the way people learn changed in the last twenty years?
Should schools teach practical skills or academic knowledge?
Do you think exams will still exist in fifty years?
Why do some adults never stop learning, while others lose interest?
What can governments do to make education fairer?
Is it better to know a little about many things or a lot about one thing?
How important is a teacher compared with good books or programs?
Do children today have too much to learn?

Work and success | work|job|business|achiev|goal|proud|success|busy|decision|team|group|organize|worked
What makes people stay in the same job for many years?
Is competition at work a good or a bad thing?
How might artificial intelligence change the jobs of ordinary people?
Do you think that hard work is always rewarded?
Why do some people give up a safe job in order to start a business?
Should people be allowed to choose their own working hours?
How has the idea of success changed since your parents were young?
Is it possible to have a successful career and a happy family life?

Family and older people | family|old person|older|grand|child whom|party or celebration|kept for a long time|laugh|proud of someone
How have the roles of men and women in the family changed?
Who should look after older people, their children or the state?
Do grandparents have an important role in bringing up children today?
What problems can arise when three generations live together?
Are parents today stricter or less strict than in the past?
Why do people have fewer children nowadays?
What can younger people learn from older people, and the other way round?
Will the family still be the most important group in society in the future?

Friends and other people | friend|neighbour|stranger|met only once|helped someone|person who|influenced|advice|truth|shared|surprised|conversation
Is it easier to make friends as a child or as an adult?
Has social media made friendships stronger or weaker?
Why do people sometimes trust strangers more than people they know?
What qualities do people look for in a friend, and do these change with age?
Do people help each other less in big cities than in small towns?
Is it possible to be friends with somebody who has completely different opinions?
How do people usually solve arguments in your culture?
Why is it difficult for some people to ask for help?

Cities and buildings | city|town|street|building|historical|new thing that has been built|crowded|improve your city|market|problem in the place
What makes a city pleasant to live in?
Should old buildings be protected even if this is expensive?
How can cities reduce the number of cars in their centres?
Why do people continue to move to big cities although life there is stressful?
Who should have more influence on the way a city develops, experts or the people who live there?
What will the cities of the future look like, in your opinion?
How important are parks and other public places?
Is it right to spend public money on impressive buildings?

Travel and tourism | journey|trip|travel|country|visit|hotel|train|recommend|got lost|place that you would like to see|place near water
What are the main reasons why people travel?
Does tourism do more good or more harm to a country?
Do you think people will travel less in the future because of the climate?
Is it better to travel alone or with others?
How can visitors show respect for the places they go to?
Can people really understand another culture during a short holiday?
Why do some people prefer to spend every holiday in the same place?
Should poorer countries depend on tourism for their income?

Technology and the internet | technolog|app or a website|internet|invention|did not work|message|email|computer
In what ways has technology made life more complicated?
Should there be an age limit for social media?
Do people have less privacy today, and does it matter?
What would be the effects on society if everybody worked from home?
Are older people at a disadvantage because of technology?
Who should decide what may be published on the internet?
Will machines ever be able to replace human contact?
How dependent should a country be on technology?

Nature and environment | nature|animal|weather|environment|garden|park|outdoor|rain|sea
Why do some people care about the environment more than others?
Should governments force people to live in a more environmentally friendly way?
How does living in a city change people's relationship with nature?
Is it more important to protect nature or to develop the economy?
What could schools do to teach children about the environment?
Do you think that new technology can solve environmental problems?
Why should we protect animals that are of no use to us?
What effects will climate change have on the way people live?

Shopping and money | shop|bought|present|gave|money|saved|furniture|clothing|service|complain|advertis
Why do people buy things that they do not need?
Is it a good thing that shops are open all day and every day?
How does advertising influence children?
Do people judge others by the things they own?
Should schools teach young people how to manage their money?
What are the effects of cheap products from abroad on a country?
Will small shops survive in the age of the internet?
Does having more choice make people happier?

Food and health | healthy|food|meal|dish|cook|eat|habit|sleep|stayed up|sport|sportsman|competition
Whose responsibility is it to keep people healthy, the government's or their own?
Why do people continue bad habits although they know the risks?
How has the diet of people in your country changed?
Should unhealthy food be more expensive?
Do people today take too little exercise, and what can be done about it?
Is mental health taken as seriously as physical health?
What role should sport play in the education of children?
Are professional sportsmen and sportswomen good role models?

Culture and art | film|music|song|concert|show|art|writer|photo|tradition|poem|saying|festival|made yourself|series|television|game|toy
Why is it important for a country to keep its traditions?
Should the government support artists with public money?
How does globalization influence local culture?
Do people need art, or is it a luxury?
Will cinemas and theatres still exist in fifty years?
Is talent something that people are born with?
How do films influence the way people see other countries?
Should everybody learn to play an instrument or to paint at school?

News and information | news|law|rule|opinion|scien|read recently
How can people know whether a piece of news is true?
Do people take enough interest in what happens in other countries?
Should there be limits on what journalists can report?
Why do people follow the lives of famous people?
Are laws the best way to change people's behaviour?
What happens to a society in which people do not trust each other?
Should young people have more influence on political decisions?
Is it a citizen's duty to be well informed?

Time and change | time|change|wait|late|patient|mistake|quiet|room|object|lost something|first time|repaired|happy|happen
Do people today have a faster life than their grandparents had?
Why are some people afraid of change?
Is it better to plan one's life or to take things as they come?
What do people learn from their mistakes?
Do you think that people are less patient than in the past?
Why do people often remember the past as better than it was?
How important is it to have time for oneself?
What changes do you expect to see in society during your lifetime?
`);
export const more3 = c => {
  const text = `${c.t} ${c.p.join(' ')}`, own = new Set(c.f), hit = themes.find(x => x.re.test(c.t)) || themes.find(x => x.re.test(text)) || themes.at(-1);
  return hit.q.filter(q => !own.has(q)).slice(0, 6);
};
