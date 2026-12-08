// Усі питання квізу. Редагуй тут: текст українською (uk) і англійською (en).
// У питаннях з варіантами ПРАВИЛЬНА відповідь завжди ПЕРША — у грі варіанти перемішуються.

export const TIME = { quiz: 30000, next: 30000, rank: 60000 };

export const STAGES = [
  { title: { uk: 'Етап 1. Квіз', en: 'Stage 1. Quiz' },
    rules: { uk: 'Ведучий зачитує питання, а ви бачите його на своїх телефонах. Щойно він натисне «Далі», запуститься таймер на 30 секунд — обери одну відповідь із чотирьох. Відповідаєш сам за себе, але бали йдуть твоєму факультету: 1 бал за кожну правильну відповідь. 10 питань, від легких до складних.',
             en: 'The host reads each question and you see it on your phone. When they press “Next”, a 30-second timer starts — pick one answer out of four. You answer on your own, but the points go to your house: 1 point per correct answer. 10 questions, from easy to hard.' } },
  { title: { uk: 'Етап 2. Що станеться далі?', en: 'Stage 2. What happens next?' },
    rules: { uk: 'Зараз на екрані ведучого буде сцена з фільму. Дивіться її до кінця: відео саме зупиниться на найцікавішому. Звуку може не бути, тож стежте за субтитрами. Потім у вас 30 секунд, щоб обрати, що станеться далі. У відповіді покажемо продовження сцени. 1 бал за правильну відповідь, 5 сцен.',
             en: 'A scene from the film will play on the host’s screen. Watch it to the end: the video stops right at the best moment. There may be no sound, so follow the subtitles. Then you have 30 seconds to pick what happens next. The answer shows how the scene continues. 1 point per correct answer, 5 scenes.' } },
  { title: { uk: 'Етап 3. Розстав по порядку', en: 'Stage 3. Put them in order' },
    rules: { uk: 'На телефоні з’являться чотири картки. Перетягни їх пальцем або стрілками в правильному порядку — на це хвилина. За кожну картку на своєму місці 0,5 бала, тож за повністю правильний порядок — 2 бали. 4 раунди.',
             en: 'Four cards appear on your phone. Drag them with your finger or the arrows into the right order — you have one minute. Each card in the right place is worth 0.5 points, so a perfect order earns 2. 4 rounds.' } },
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
    top: { uk: 'Найбільше балів', en: 'Most points' }, bottom: { uk: 'Найменше балів', en: 'Fewest points' },
    items: [
      { name: { uk: 'Ґрифіндор', en: 'Gryffindor' }, value: { uk: '482 бали', en: '482 points' } },
      { name: { uk: 'Слизерин', en: 'Slytherin' }, value: { uk: '472 бали', en: '472 points' } },
      { name: { uk: 'Рейвенклов', en: 'Ravenclaw' }, value: { uk: '426 балів', en: '426 points' } },
      { name: { uk: 'Гафелпаф', en: 'Hufflepuff' }, value: { uk: '352 бали', en: '352 points' } },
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
