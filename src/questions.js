// Усі питання квізу. Редагуй тут: текст українською (uk) і англійською (en).
// У питаннях з варіантами ПРАВИЛЬНА відповідь завжди ПЕРША — у грі варіанти перемішуються.

export const TIME = { quiz: 30000, next: 30000, rank: 60000, tf: 15000, blitz: 10000 };

export const STAGES = [
  { title: { uk: 'Етап 1. Квіз', en: 'Stage 1. Quiz' },
    rules: { uk: 'Ведучий зачитує питання, а ви бачите його на своїх телефонах. Щойно він натисне ▶ (або за кілька секунд саме), запуститься таймер на 30 секунд — обери одну відповідь із чотирьох. Відповідаєш сам за себе, але бали йдуть твоєму факультету: 1 бал за кожну правильну відповідь. 10 питань, від легких до складних.',
             en: 'The host reads each question and you see it on your phone. When they press “Next”, a 30-second timer starts — pick one answer out of four. You answer on your own, but the points go to your house: 1 point per correct answer. 10 questions, from easy to hard.' } },
  { title: { uk: 'Етап 2. Що станеться далі?', en: 'Stage 2. What happens next?' },
    rules: { uk: 'Попкорн готовий? 🍿 Зараз на екрані ведучого буде сцена з фільму, і вона обірветься на найцікавішому місці! Коли відео зупиниться, з’явиться питання: що станеться далі? Звуку може не бути, тож стежте за субтитрами. 30 секунд на роздуми, а потім покажемо, як усе було насправді. 1 бал за кожне влучне передбачення!',
             en: 'Popcorn ready? 🍿 A film scene is about to play on the host’s screen, and it cuts off right at the best moment! When the video stops, the question appears: what happens next? There may be no sound, so follow the subtitles. 30 seconds to think, then we show how it really went. 1 point for every spot-on prediction!' } },
  { title: { uk: 'Етап 3. Розстав по порядку', en: 'Stage 3. Put them in order' },
    rules: { uk: 'На телефоні з’являться чотири картки. Перетягни їх пальцем або стрілками в правильному порядку — на це хвилина. За кожну картку на своєму місці 0,5 бала, тож за повністю правильний порядок — 2 бали. 4 раунди.',
             en: 'Four cards appear on your phone. Drag them with your finger or the arrows into the right order — you have one minute. Each card in the right place is worth 0.5 points, so a perfect order earns 2. 4 rounds.' } },
  { title: { uk: 'Етап 4. Що було насправді?', en: 'Stage 4. What really happened?' },
    rules: { uk: 'На екрані смішна карикатура на відому сцену, але щось у ній пішло зовсім не так. Згадайте, як усе було у фільмі насправді, і оберіть правильний варіант. 30 секунд, 1 бал за правильну відповідь. 5 сцен.',
             en: 'The screen shows a funny caricature of a famous scene, but something in it went very wrong. Remember what really happened in the film and pick the right option. 30 seconds, 1 point per correct answer. 5 scenes.' } },
  { title: { uk: 'Етап 5. Правда чи міф?', en: 'Stage 5. Truth or myth?' },
    rules: { uk: 'Ведучий читає факт про зйомки фільмів, а ви вирішуєте: це правда чи міф? Лише два варіанти й 15 секунд на роздуми. 1 бал за правильну відповідь. 10 фактів.',
             en: 'The host reads a fact about making the films, and you decide: truth or myth? Just two options and 15 seconds to think. 1 point per correct answer. 10 facts.' } },
  { title: { uk: 'Етап 6. Уважність', en: 'Stage 6. Attention' },
    rules: { uk: 'Час перевірити, хто тут справжній детектив! 🔎 Спершу просто дивіться сцену: здається, нічого особливого, герої собі розмовляють. Але питання буде зовсім не про них, а про дрібницю: що лежало на столі, хто що тримав, у чому були вдягнені. Тож дивіться не на того, хто говорить, а на все довкола! Питання з’явиться після відео. 30 секунд на відповідь, 1 бал.',
             en: 'Time to find out who’s a real detective! 🔎 First just watch the scene: nothing special seems to happen, the characters are just chatting. But the question won’t be about them, it’ll be about a small detail: what was on the table, who was holding what, what they were wearing. So don’t watch whoever is talking, watch everything around them! The question appears after the video. 30 seconds to answer, 1 point.' } },
  { title: { uk: 'Етап 7. Бліц', en: 'Stage 7. Blitz' },
    rules: { uk: 'Швидкі питання одне за одним: таймер стартує сам через 2 секунди, і на відповідь лише 10 секунд. Не думайте довго! 1 бал за правильну відповідь. 10 питань.',
             en: 'Quick questions one after another: the timer starts by itself after 2 seconds, and you have just 10 seconds to answer. Don’t overthink! 1 point per correct answer. 10 questions.' } },
];

const Q = (uk, en, ...o) => ({ q: { uk, en }, o: o.map(([u, e]) => ({ uk: u, en: e })) });

// Етап 1 — від легших до складніших.
// F(...) — варіанти показуються САМЕ В ТАКОМУ ПОРЯДКУ, correct — номер правильного варіанта (1–4).
// media — фото до самого питання (над питанням), answer — фото, що з’являється разом із правильною відповіддю.
// Файли кладуться в public/media/. Якщо файлу немає, сайт його просто не показує.
const F = (correct, uk, en, ...o) => ({ q: { uk, en }, o: o.map(([u, e]) => ({ uk: u, en: e })), correct });

export const STAGE1 = [
  { ...F(3, 'З якої платформи вирушає Гоґвортс-експрес?', 'Which platform does the Hogwarts Express leave from?',
      ['7½', '7½'], ['10¼', '10¼'], ['9¾', '9¾'], ['3¾', '3¾']), media: 'media/train-viaduct.webp', answer: 'media/platform.webp' },
  { ...F(2, 'Що робить заклинання «Люмос»?', 'What does the “Lumos” spell do?',
      ['Відмикає двері', 'Unlocks doors'], ['Запалює світло на кінці палички', 'Lights the tip of the wand'], ['Притягує предмет', 'Summons an object'], ['Обеззброює суперника', 'Disarms an opponent']), answer: 'media/lumos.webp' },
  { ...F(4, 'Яке заклинання змушує предмети левітувати?', 'Which spell makes objects levitate?',
      ['Акціо', 'Accio'], ['Алогомора', 'Alohomora'], ['Вінгардіум Левіосá', 'Wingardium Levio-SA'], ['Вінгардіум Левіóса', 'Wingardium Levi-O-sa']), answer: 'media/leviosa.webp',
    fact: { uk: 'Саме так, з наголосом на «о», виправляла Рона Герміона.', en: 'That’s exactly how Hermione corrected Ron: “It’s Levi-O-sa, not Levio-SA!”' } },
  { ...F(2, 'Як звати сову Гаррі?', 'What is the name of Harry’s owl?',
      ['Ерол', 'Errol'], ['Гедвіґа', 'Hedwig'], ['Фоукс', 'Fawkes'], ['Бакбік', 'Buckbeak']), answer: 'media/hedwig.webp' },
  { ...F(3, 'Що Рон щороку отримує на Різдво від мами?', 'What does Ron get from his mum every Christmas?',
      ['Шоколадну жабу', 'A Chocolate Frog'], ['Пакунок жартівливих цукерок від близнюків', 'A bag of the twins’ prank sweets'], ['В’язаний светр', 'A knitted jumper'], ['Шарф кольорів Ґрифіндору', 'A scarf in Gryffindor colours']), answer: 'media/sweater.webp' },
  { ...F(4, 'На якій позиції Рон грав у команді Ґрифіндору з квідичу?', 'Which position did Ron play for the Gryffindor Quidditch team?',
      ['Ловець', 'Seeker'], ['Загонич', 'Chaser'], ['Відбивач', 'Beater'], ['Воротар', 'Keeper']), answer: 'media/ron-keeper.webp' },
  { ...F(3, 'Хто такий Добі?', 'Who is Dobby?',
      ['Ґоблін', 'A goblin'], ['Садовий гном', 'A garden gnome'], ['Домовий ельф', 'A house-elf'], ['Лепрекон', 'A leprechaun']), answer: 'media/dobby.webp' },
  { ...F(2, 'Скільки гравців у команді з квідичу?', 'How many players are on a Quidditch team?',
      ['5', '5'], ['7', '7'], ['9', '9'], ['11', '11']), answer: 'media/quidditch-team.webp' },
  { ...F(4, 'Якої форми патронус Гаррі?', 'What form does Harry’s Patronus take?',
      ['Видра', 'An otter'], ['Кіт', 'A cat'], ['Вовк', 'A wolf'], ['Олень', 'A stag']), answer: 'media/patronus.webp' },
  { ...F(2, 'У фільмах тут знімали вхід до одного з чарівних місць. До якого?', 'In the films, the entrance to one magical place was shot here. Which one?',
      ['Банк Ґрінґотс', 'Gringotts Bank'], ['Паб «Дірявий казан»', 'The Leaky Cauldron'], ['Крамниця Олівандера', 'Ollivanders'], ['Книгарня «Флоріш і Блоттс»', 'Flourish and Blotts']),
    media: 'media/leadenhall.webp', answer: 'media/leaky-cauldron.webp',
    fact: { uk: 'Це ринок Леденголл у Лондоні.', en: 'This is Leadenhall Market in London.' } },
];
// Якщо фото для питання з картинкою не завантажиться, його замінить це питання.
export const STAGE1_SPARE = Q('Що робить заклинання «Експеліармус»?', 'What does “Expelliarmus” do?', ['Обеззброює суперника', 'Disarms an opponent'], ['Змушує предмет літати', 'Makes an object fly'], ['Стирає пам’ять', 'Erases memories'], ['Загоює рани', 'Heals wounds']);

// Етап 2 — від легших до складніших. media: кадр або коротке відео сцени до питання, answer: що сталося далі.
export const STAGE2 = [
  // 1. «Таємна кімната»
  { ...F(2, 'Рон і Гаррі на летючому автомобілі врізаються у Войовничу вербу. Що станеться далі?', 'Ron and Harry crash the flying car into the Whomping Willow. What happens next?',
      ['Гаррі й Рон вилазять, а машину розносить на шматки', 'They climb out and the car is smashed to pieces'], ['Автомобіль викидає їх разом із речами й сам їде в Заборонений ліс', 'The car throws them and their luggage out and drives off into the Forbidden Forest'],
      ['Верба підкидає машину просто до вікон Великої зали', 'The willow flings the car right up to the Great Hall windows'], ['Машину зупиняє Снейп і веде хлопців до Дамблдора', 'Snape stops the car and takes the boys to Dumbledore']) },
  // 2. «Таємна кімната»
  { ...F(4, 'Локарт на уроці відкриває клітку з корнуольськими піксі. Що станеться далі?', 'In class, Lockhart opens a cage of Cornish pixies. What happens next?',
      ['Локарт одним заклинанням заморожує всіх піксі', 'Lockhart freezes all the pixies with a single spell'], ['Піксі вилітають у вікно й зникають', 'The pixies fly out of the window and vanish'],
      ['Піксі відбирають у Локарта паличку й зачаровують його', 'The pixies steal Lockhart’s wand and jinx him'], ['Піксі хапають Невіла й підвішують його на люстру', 'The pixies grab Neville and hang him from the chandelier']) },
  // 3. «В’язень Азкабану»
  { ...F(1, 'Невіл виходить проти шафи з богартом, і звідти з’являється Снейп. Що станеться далі?', 'Neville faces the boggart wardrobe, and Snape steps out. What happens next?',
      ['Снейп опиняється в сукні, капелюсі з опудалом птаха й з червоною сумочкою', 'Snape ends up in a dress, a hat with a stuffed bird and a red handbag'], ['Снейп перетворюється на величезного павука на роликах', 'Snape turns into a giant spider on roller skates'],
      ['Снейп стає маленьким і ховається назад у шафу', 'Snape shrinks and hides back in the wardrobe'], ['Снейп вбирається в балетну пачку й танцює', 'Snape is put in a tutu and starts dancing']) },
  // 4. «Філософський камінь»
  { ...F(3, 'У чарівних шахах Рон вирішує пожертвувати собою й робить хід конем. Що станеться далі?', 'In wizard’s chess, Ron decides to sacrifice himself and moves his knight. What happens next?',
      ['Фігури завмирають і пропускають усіх далі', 'The pieces freeze and let everyone through'], ['Рон одразу ставить мат білому королю', 'Ron checkmates the white king straight away'],
      ['Біла королева розбиває його коня, Рон падає, а Гаррі ставить мат', 'The white queen smashes his knight, Ron falls, and Harry gives checkmate'], ['Шахівниця провалюється, і всі падають униз', 'The board collapses and they all fall through']) },
  // 5. «Келих вогню»
  { ...F(2, 'Перше завдання: Гаррі злітає на мітлі над угорським рогохвостом. Що станеться далі?', 'First task: Harry flies up on his broom above the Hungarian Horntail. What happens next?',
      ['Гаррі одразу хапає золоте яйце й приземляється', 'Harry grabs the golden egg at once and lands'], ['Дракон зриває ланцюг і женеться за Гаррі над дахами замку', 'The dragon breaks its chain and chases Harry over the castle roofs'],
      ['Дракона присипляють, і завдання починають знову', 'The dragon is put to sleep and the task restarts'], ['Гаррі падає з мітли, а Дамблдор ловить його заклинанням', 'Harry falls off his broom and Dumbledore catches him with a spell']) },
  // ---- питання на уважність: сцена грає, потім питання про дрібницю. Відео — у media.js під ключами 2-6 … 2-13 ----
  { detail: true, ...F(2, 'Які штани були в Рона?', 'What trousers was Ron wearing?',
      ['Червоні в клітинку', 'Red tartan'], ['У вертикальну блакитно-білу смужку', 'Blue and white vertical stripes'], ['Сірі спортивні', 'Grey joggers'], ['Зелені з оленями', 'Green with reindeer']) },
  { detail: true, ...F(3, 'Що їв Рон?', 'What was Ron eating?',
      ['Курячу ніжку', 'A chicken leg'], ['Пиріг з м’ясом', 'A meat pie'], ['Цукерки й торт', 'Sweets and cake'], ['Тост із джемом', 'Toast with jam']) },
  { detail: true, ...F(4, 'Що тримав Рон у руці?', 'What was Ron holding in his hand?',
      ['Скляну пляшку води', 'A glass bottle of water'], ['Шоколадну жабу', 'A Chocolate Frog'], ['Чарівну паличку', 'His wand'], ['Коросту', 'Scabbers']) },
  { detail: true, ...F(2, 'Що їли Рон і близнюки?', 'What were Ron and the twins eating?',
      ['Яблука', 'Apples'], ['Булочки', 'Buns'], ['Тости', 'Toast'], ['Шоколадних жаб', 'Chocolate Frogs']) },
  { detail: true, ...F(4, 'Що стояло на каміні посередині?', 'What stood in the middle of the mantelpiece?',
      ['Ваза з квітами', 'A vase of flowers'], ['Фотографія Дадлі', 'A photo of Dudley'], ['Свічник', 'A candlestick'], ['Годинник', 'A clock']) },
  // запасні — увімкнуться, коли для них з’явиться відео в media.js
  { detail: true, ...F(3, 'Олівандер: скільки паличок спробував Гаррі, перш ніж знайшов свою?', 'Ollivander’s: how many wands did Harry try before he found his own?',
      ['Одну', 'One'], ['Дві', 'Two'], ['Три', 'Three'], ['П’ять', 'Five']) },
  { detail: true, ...F(1, 'Чия картка була в шоколадній жабі Гаррі?', 'Whose card was in Harry’s Chocolate Frog?',
      ['Дамблдора', 'Dumbledore'], ['Мерліна', 'Merlin'], ['Морґани', 'Morgana'], ['Фламеля', 'Flamel']) },
  { detail: true, ...F(2, 'Кого з головних героїв на церемонії розподілу викликали першим?', 'Which of the main characters was called first at the Sorting?',
      ['Гаррі', 'Harry'], ['Герміону', 'Hermione'], ['Рона', 'Ron'], ['Драко', 'Draco']) },
  { detail: true, ...F(4, 'Що літало під стелею Великої зали на бенкеті до Гелловіну, окрім свічок?', 'What floated under the Great Hall ceiling at the Halloween feast, besides candles?',
      ['Кажани з паперу', 'Paper bats'], ['Привиди', 'Ghosts'], ['Сови', 'Owls'], ['Гарбузи', 'Pumpkins']) },
  { detail: true, ...F(3, 'Якого кольору була сукня Герміони на Різдвяному балу?', 'What colour was Hermione’s dress at the Yule Ball?',
      ['Синя', 'Blue'], ['Біла', 'White'], ['Рожева', 'Pink'], ['Червона', 'Red']) },
];

// Актори для раундів з фото. Зріст, дати народження й фото сервер бере з Wikidata / Wikimedia Commons.
export const ACTORS = [
  ['Гаррі Поттер', 'Harry Potter', 'Деніел Редкліф', 'Daniel Radcliffe'],
  ['Герміона Ґрейнджер', 'Hermione Granger', 'Емма Вотсон', 'Emma Watson'],
  ['Рон Візлі', 'Ron Weasley', 'Руперт Ґрінт', 'Rupert Grint'],
  ['Албус Дамблдор', 'Albus Dumbledore', 'Майкл Ґембон', 'Michael Gambon'],
  ['Северус Снейп', 'Severus Snape', 'Алан Рікман', 'Alan Rickman'],
  ['Рубеус Геґрід', 'Rubeus Hagrid', 'Роббі Колтрейн', 'Robbie Coltrane'],
  ['Мінерва Макґонеґел', 'Minerva McGonagall', 'Меґґі Сміт', 'Maggie Smith'],
  ['Драко Мелфой', 'Draco Malfoy', 'Том Фелтон', 'Tom Felton'],
  ['Лорд Волдеморт', 'Lord Voldemort', 'Рейф Файнс', 'Ralph Fiennes'],
  ['Сіріус Блек', 'Sirius Black', 'Ґері Олдмен', 'Gary Oldman'],
  ['Луна Лавґуд', 'Luna Lovegood', 'Еванна Лінч', 'Evanna Lynch'],
  ['Невіл Лонґботом', 'Neville Longbottom', 'Метью Льюїс', 'Matthew Lewis'],
  ['Джіні Візлі', 'Ginny Weasley', 'Бонні Райт', 'Bonnie Wright'],
  ['Белатриса Лестранж', 'Bellatrix Lestrange', 'Гелена Бонем Картер', 'Helena Bonham Carter'],
  ['Луціус Мелфой', 'Lucius Malfoy', 'Джейсон Айзекс', 'Jason Isaacs'],
  ['Ремус Люпин', 'Remus Lupin', 'Девід Тьюліс', 'David Thewlis'],
  ['Долорес Амбридж', 'Dolores Umbridge', 'Імелда Стонтон', 'Imelda Staunton'],
  ['Седрик Діґорі', 'Cedric Diggory', 'Роберт Паттінсон', 'Robert Pattinson'],
  ['Молі Візлі', 'Molly Weasley', 'Джулі Волтерс', 'Julie Walters'],
  ['Ґилдерой Локарт', 'Gilderoy Lockhart', 'Кеннет Брана', 'Kenneth Branagh'],
].map(([uk, enName, actorUk, en]) => ({ name: { uk, en: enName }, actor: { uk: actorUk, en }, en }));

// Раунди етапу 3 — від легших до складніших. Для «static» картки вказані В ПРАВИЛЬНОМУ ПОРЯДКУ (згори вниз).
// Раунди етапу 3 (у такому порядку). Для «static» картки вказані В ПРАВИЛЬНОМУ ПОРЯДКУ (згори вниз).
// actors: fixed — саме ці актори; include/exclude — кого обов’язково взяти / ніколи не брати; order — напрямок.
export const RANK_ROUNDS = [
  { type: 'static', answer: 'media/3-4.jpg',
    title: { uk: 'Розстав факультети за балами наприкінці першого року Гаррі (після бонусів Дамблдора)', en: 'Rank the houses by points at the end of Harry’s first year (after Dumbledore’s bonus points)' },
    top: { uk: 'Найменше балів', en: 'Fewest points' }, bottom: { uk: 'Найбільше балів', en: 'Most points' },
    items: [
      { name: { uk: 'Гафелпаф', en: 'Hufflepuff' }, value: { uk: '352 бали', en: '352 points' } },
      { name: { uk: 'Рейвенклов', en: 'Ravenclaw' }, value: { uk: '426 балів', en: '426 points' } },
      { name: { uk: 'Слизерин', en: 'Slytherin' }, value: { uk: '472 бали', en: '472 points' } },
      { name: { uk: 'Ґрифіндор', en: 'Gryffindor' }, value: { uk: '482 бали', en: '482 points' } },
    ] },
  { type: 'static', answer: 'media/3-1.jpg',
    title: { uk: 'Розстав події першого року Гаррі в Гоґвортсі за порядком', en: 'Put the events of Harry’s first year at Hogwarts in order' },
    top: { uk: 'Найраніше', en: 'Earliest' }, bottom: { uk: 'Найпізніше', en: 'Latest' },
    items: [
      { name: { uk: 'Церемонія розподілу', en: 'The Sorting ceremony' }, value: { uk: '1 вересня', en: '1 September' } },
      { name: { uk: 'Троль у школі на Гелловін', en: 'A troll in the school on Halloween' }, value: { uk: 'Гелловін', en: 'Halloween' } },
      { name: { uk: 'Перший матч Гаррі з квідичу', en: 'Harry’s first Quidditch match' }, value: { uk: 'Листопад', en: 'November' } },
      { name: { uk: 'Мантія-невидимка в подарунок', en: 'The Invisibility Cloak as a gift' }, value: { uk: 'Різдво', en: 'Christmas' } },
    ] },
  { type: 'actors', metric: 'age', order: 'youngFirst', fixed: ['Emma Watson', 'Rupert Grint', 'Daniel Radcliffe', 'Matthew Lewis'], answer: 'media/3-2.jpg' },
  { type: 'actors', metric: 'height', order: 'shortFirst', include: ['Michael Gambon'], exclude: ['Evanna Lynch'], answer: 'media/3-3.jpg' },
];
// Запасні раунди, якщо дані акторів не завантажаться (по одному на кожен раунд з акторами).
export const RANK_SPARE = [
  { type: 'static',
    title: { uk: 'Розстав книжки за порядком виходу', en: 'Put the books in order of publication' },
    top: { uk: 'Найперша', en: 'First' }, bottom: { uk: 'Найпізніша', en: 'Latest' },
    items: [
      { name: { uk: 'Таємна кімната', en: 'Chamber of Secrets' }, value: { uk: '1998', en: '1998' } },
      { name: { uk: 'В’язень Азкабану', en: 'Prisoner of Azkaban' }, value: { uk: '1999', en: '1999' } },
      { name: { uk: 'Келих вогню', en: 'Goblet of Fire' }, value: { uk: '2000', en: '2000' } },
      { name: { uk: 'Орден Фенікса', en: 'Order of the Phoenix' }, value: { uk: '2003', en: '2003' } },
    ] },
  { type: 'static',
    title: { uk: 'Розстав події за роком навчання Гаррі', en: 'Put the events in order of Harry’s school years' },
    top: { uk: 'Найраніше', en: 'Earliest' }, bottom: { uk: 'Найпізніше', en: 'Latest' },
    items: [
      { name: { uk: 'Пошуки філософського каменя', en: 'The hunt for the Philosopher’s Stone' }, value: { uk: '1 курс', en: 'Year 1' } },
      { name: { uk: 'Відкриття Таємної кімнати', en: 'The Chamber of Secrets is opened' }, value: { uk: '2 курс', en: 'Year 2' } },
      { name: { uk: 'Втеча Сіріуса Блека з Азкабану', en: 'Sirius Black escapes from Azkaban' }, value: { uk: '3 курс', en: 'Year 3' } },
      { name: { uk: 'Турнір трьох чарівників', en: 'The Triwizard Tournament' }, value: { uk: '4 курс', en: 'Year 4' } },
    ] },
];

// Етап 4 — «Що було насправді?». media — смішна карикатура (малюєш у Gemini), answer — необов’язкова «справжня» картинка.
export const STAGE4 = [
  { ...F(3, 'Як Геґрід насправді увійшов до хатини на скелі?', 'How did Hagrid really get into the hut on the rock?',
      ['Через камін', 'Through the fireplace'], ['Ліз у вікно', 'Climbed in through the window'], ['Виламав двері', 'Knocked the door down'], ['Дурслі самі йому відчинили', 'The Dursleys let him in']),
    media: 'media/4-1.webp', answer: 'media/4-1-a.webp' },
  { ...F(2, 'Хто насправді прогнав дементора в потязі?', 'Who really drove the Dementor away on the train?',
      ['Гаррі', 'Harry'], ['Люпин', 'Lupin'], ['Дамблдор', 'Dumbledore'], ['Герміона', 'Hermione']),
    media: 'media/4-2.webp', answer: 'media/4-2-a.webp' },
  { ...F(4, 'Як Фред і Джордж насправді покинули Гоґвортс?', 'How did Fred and George really leave Hogwarts?',
      ['Перенеслися через камін', 'Through the Floo network'], ['Пішли через таємний хід', 'Through a secret passage'], ['Їх виключила Амбридж', 'Umbridge expelled them'], ['Полетіли на мітлах під феєрверки', 'Flew off on broomsticks amid fireworks']),
    media: 'media/4-3.webp', answer: 'media/4-3-a.webp' },
  { ...F(1, 'На кого насправді перетворились Гаррі й Рон після оборотного зілля?', 'Who did Harry and Ron really turn into with Polyjuice Potion?',
      ['На Креба і Ґойла', 'Crabbe and Goyle'], ['На Фреда й Джорджа', 'Fred and George'], ['На Драко й Блейза', 'Draco and Blaise'], ['На Персі й Олівера', 'Percy and Oliver']),
    media: 'media/4-4.webp', answer: 'media/4-4-a.webp' },
  { ...F(2, 'З ким Невіл насправді танцював на Різдвяному балу?', 'Who did Neville really dance with at the Yule Ball?',
      ['З Луною', 'Luna'], ['З Джинні', 'Ginny'], ['З Парваті', 'Parvati'], ['З Герміоною', 'Hermione']),
    media: 'media/4-5.webp', answer: 'media/4-5-a.webp' },
];

// Етап 5 — «Правда чи міф?» (20 секунд). fact показується після відповіді.
export const STAGE5 = [
  { ...F(1, 'Деніел Редкліф за час зйомок «зносив» близько 160 пар окулярів.', 'Daniel Radcliffe went through around 160 pairs of glasses during filming.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Правда: окуляри постійно ламались і губились, тож їх доводилось замінювати.', en: 'Truth: the glasses kept breaking and getting lost, so they were constantly replaced.' } },
  { ...F(2, 'Емма Вотсон спершу пробувалась на роль Джинні.', 'Emma Watson first auditioned for the role of Ginny.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Міф: Емма одразу пробувалась на роль Герміони.', en: 'Myth: Emma auditioned for Hermione from the start.' } },
  { ...F(1, 'Гедвіґу грало декілька сов.', 'Hedwig was played by several owls.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Правда: роль ділили кілька полярних сов, а головною була сова на ім’я Ґізмо.', en: 'Truth: several snowy owls shared the role, with one called Gizmo as the lead.' } },
  { ...F(2, 'Майкл Ґембон грав Дамблдора в усіх фільмах.', 'Michael Gambon played Dumbledore in every film.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Міф: у перших двох фільмах Дамблдора грав Річард Гарріс.', en: 'Myth: Richard Harris played Dumbledore in the first two films.' } },
  { ...F(1, 'У першому фільмі над Великою залою висіли справжні свічки на нитках.', 'In the first film, real candles hung on strings above the Great Hall.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Правда: але вогонь перепалював нитки, свічки падали, тож згодом їх домальовували на комп’ютері.', en: 'Truth: but the flames burned through the strings and the candles fell, so later they were added digitally.' } },
  { ...F(2, 'Алан Рікман до виходу останньої книги нічого не знав про таємницю Снейпа.', 'Alan Rickman knew nothing about Snape’s secret until the last book came out.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Міф: Джоан Ролінґ розповіла йому головну таємницю Снейпа ще на початку зйомок.', en: 'Myth: J.K. Rowling told him Snape’s key secret early on in filming.' } },
  { ...F(1, 'У деяких сценах Геґріда грав колишній регбіст.', 'In some scenes Hagrid was played by a former rugby player.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Правда: дублером Геґріда був регбіст Мартін Бейфілд у великому костюмі.', en: 'Truth: his body double was rugby player Martin Bayfield in a huge suit.' } },
  { ...F(2, 'Добі у фільмах озвучувала жінка.', 'Dobby was voiced by a woman in the films.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Міф: Добі озвучив актор Тобі Джонс.', en: 'Myth: Dobby was voiced by actor Toby Jones.' } },
  { ...F(1, 'У Гаррі у фільмах сині очі, бо Деніелу Редкліфу не підійшли зелені контактні лінзи.', 'Harry has blue eyes in the films because green contact lenses didn’t suit Daniel Radcliffe.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Правда: від лінз у Деніела почалось подразнення очей, тож від них відмовились.', en: 'Truth: the lenses irritated Daniel’s eyes, so they were dropped.' } },
  { ...F(2, 'Золотий снич знімали як справжній літаючий реквізит на тонких нитках.', 'The Golden Snitch was filmed as a real flying prop on thin strings.', ['Правда', 'Truth'], ['Міф', 'Myth']), fact: { uk: 'Міф: снич у польоті повністю намальований на комп’ютері.', en: 'Myth: the flying Snitch is entirely computer-generated.' } },
];

// Етап 6 — бліц (15 секунд).
export const STAGE6 = [
  { ...F(2, 'Як звати кота Герміони?', 'What is the name of Hermione’s cat?', ['Місіс Норріс', 'Mrs Norris'], ['Криволапик', 'Crookshanks'], ['Бакбік', 'Buckbeak'], ['Трев', 'Trevor']) },
  { ...F(4, 'Яке заклинання обеззброює суперника?', 'Which spell disarms an opponent?', ['Ступефай', 'Stupefy'], ['Люмос', 'Lumos'], ['Акціо', 'Accio'], ['Експеліармус', 'Expelliarmus']) },
  { ...F(2, 'Як звати фенікса Дамблдора?', 'What is the name of Dumbledore’s phoenix?', ['Гедвіґа', 'Hedwig'], ['Фоукс', 'Fawkes'], ['Норберт', 'Norbert'], ['Ерол', 'Errol']) },
  { ...F(1, 'Як звати пса Геґріда?', 'What is the name of Hagrid’s dog?', ['Ікло', 'Fang'], ['Рекс', 'Rex'], ['Бобік', 'Bobik'], ['Барон', 'Baron']) },
  { ...F(3, 'Скільки братів у Рона?', 'How many brothers does Ron have?', ['3', '3'], ['4', '4'], ['5', '5'], ['6', '6']) },
  { ...F(3, 'Що відкриває заклинання «Алогомора»?', 'What does the “Alohomora” spell open?', ['Портали', 'Portals'], ['Книги', 'Books'], ['Замки', 'Locks'], ['Таємні кімнати', 'Secret rooms']) },
  { ...F(4, 'Хто викладає зілля в перших фільмах?', 'Who teaches Potions in the early films?', ['Макґонеґел', 'McGonagall'], ['Флитвік', 'Flitwick'], ['Люпин', 'Lupin'], ['Снейп', 'Snape']) },
  { ...F(4, 'Яке зілля приносить удачу?', 'Which potion brings good luck?', ['Амортенція', 'Amortentia'], ['Оборотне зілля', 'Polyjuice Potion'], ['Зілля правди', 'Veritaserum'], ['Фелікс Феліцис', 'Felix Felicis']) },
  { ...F(2, 'Що Гаррі ловить у квідичі?', 'What does Harry catch in Quidditch?', ['Квафл', 'The Quaffle'], ['Снич', 'The Snitch'], ['Бладжер', 'A Bludger'], ['Мітлу', 'A broom']) },
  { ...F(3, 'Яка тварина — символ Рейвенклову?', 'Which animal is the symbol of Ravenclaw?', ['Ворон', 'Raven'], ['Сова', 'Owl'], ['Орел', 'Eagle'], ['Сокіл', 'Falcon']) },
];
