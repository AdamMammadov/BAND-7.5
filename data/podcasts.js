const bbc = (id, t, lvl, az) => ({ id, t, lvl, az, by: 'BBC', feed: `https://podcasts.files.bbci.co.uk/${id}.rss` });
/* feeds the app can open and play itself */
export const feeds = [
bbc('p02pc9tn', '6 Minute English', 'B1-B2', 'Altı dəqiqə, bir mövzu, altı yeni söz. Hər gün üçün ən yaxşı seçim.'),
bbc('p05hw4bq', 'Learning English from the News', 'B1-B2', 'Xəbər başlıqlarından söz və ifadələr.'),
bbc('p02pc9zn', 'Learning English Conversations', 'B1', 'Gündəlik danışıq ifadələri, qısa dialoqlar.'),
bbc('p02pc9xz', 'Learning English Vocabulary', 'B1', 'Söz ehtiyatı üçün qısa buraxılışlar.'),
bbc('p02pc9wq', 'Learning English Grammar', 'B1', 'Qrammatika izahları səslə.'),
bbc('p004t1hd', 'Witness History', 'B2-C1', 'Tarixi hadisəni görən adam danışır, 9 dəqiqə. Listening Part 2 üçün yaxşı məşqdir.'),
bbc('p02nq0gn', 'Global News Podcast', 'C1', 'Gündəlik dünya xəbərləri, müxtəlif aksentlər.'),
bbc('p002w557', 'Discovery', 'C1', 'Elm sənədli verilişi. Listening Part 4 səviyyəsi.'),
bbc('p016tmg1', 'The History Hour', 'C1', 'Bir saatlıq tarix hekayələri.'),
bbc('b00snr0w', 'The Infinite Monkey Cage', 'C1', 'Elm və yumor, sürətli canlı söhbət. Part 3 üçün.'),
bbc('b006qykl', 'In Our Time', 'C2', 'Üç professor, bir mövzu, 45 dəqiqə. Ən çətin səviyyə.')
];
export const links = [
['VOA Learning English', 'A2-B1', 'https://learningenglish.voanews.com/', 'Yavaş oxunan xəbər və hekayələr, mətni ilə birlikdə.'],
["Luke's English Podcast", 'B2-C1', 'https://teacherluke.co.uk/', 'Britaniyalı müəllim, yumorlu uzun söhbətlər.'],
['All Ears English', 'B1-B2', 'https://www.allearsenglish.com/', 'Amerika danışıq dili, idiomlar.'],
['IELTS Podcast', 'B2', 'https://ieltspodcast.com/', 'İmtahan strategiyası və Writing haqqında.'],
['TED Talks Daily', 'C1', 'https://www.ted.com/podcasts/ted-talks-daily', 'Hər gün bir çıxış. Fikir və nümunə mənbəyi.'],
['6 Minute English: mətnlər', 'B1-B2', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', 'Buraxılışların tam mətni və məşqləri.']
];
