// Усі питання квізу. Редагуй тут: текст українською (uk) і англійською (en).
// У питаннях з варіантами ПРАВИЛЬНА відповідь завжди ПЕРША — у грі варіанти перемішуються.

export const TIME = { quiz: 30000, next: 40000, rank: 60000, tf: 20000, blitz: 15000 };

export const STAGES = [
  { title: { uk: 'Етап 1. Квіз', en: 'Stage 1. Quiz' },
    rules: { uk: 'Ведучий зачитує питання, після чого у вас буде 30 секунд на відповідь. Кожна правильна відповідь приносить вашому факультету 1 бал!',
             en: 'The host reads the question, and then you have 30 seconds to answer. Every correct answer brings your house 1 point!' } },
  { title: { uk: 'Етап 2. Що станеться далі?', en: 'Stage 2. What happens next?' },
    rules: { uk: 'Зараз на екрані ведучого буде сцена з фільму, і вона обірветься на найважливішому моменті! Ваше завдання — вгадати, що станеться далі. На відповідь 40 секунд.',
             en: 'A film scene is about to play on the host’s screen, and it cuts off at the most important moment! Your job is to guess what happens next. You have 40 seconds to answer.' } },
  { title: { uk: 'Етап 3. Розстав по порядку', en: 'Stage 3. Put them in order' },
    rules: { uk: 'На телефоні з’являться чотири картки — розставте їх у правильному порядку. Кожна картка на своєму місці дає 0,5 бала, тож за ідеальний порядок — цілих 2 бали. На кожен раунд хвилина.',
             en: 'Four cards appear on your phone — put them in the right order. Each card in its place is worth 0.5 points, so a perfect order earns a full 2 points. One minute per round.' } },
  { title: { uk: 'Етап 4. Що було насправді?', en: 'Stage 4. What really happened?' },
    rules: { uk: 'На екрані смішна карикатура на відому сцену, де все пішло шкереберть. Згадайте, як було у фільмі насправді, і оберіть правильну відповідь. 30 секунд, 1 бал.',
             en: 'The screen shows a funny caricature of a famous scene where everything went topsy-turvy. Remember how it really was in the film and pick the right answer. 30 seconds, 1 point.' } },
  { title: { uk: 'Етап 5. Правда чи міф?', en: 'Stage 5. Truth or myth?' },
    rules: { uk: 'Ведучий читає факт про зйомки фільмів, а ви вирішуєте: це правда чи міф? Лише два варіанти й 20 секунд на роздуми. 1 бал за правильну відповідь.',
             en: 'The host reads a fact about making the films, and you decide: truth or myth? Just two options and 20 seconds to think. 1 point per correct answer.' } },
  { title: { uk: 'Етап 6. Уважність', en: 'Stage 6. Attention' },
    rules: { uk: 'На екрані буде сцена — роздивіться її уважно, бо питання буде про дрібниці. На відповідь 40 секунд, за правильну — 1 бал.',
             en: 'A scene will play on the screen — look at it closely, because the question will be about small details. 40 seconds to answer, 1 point if correct.' } },
  { title: { uk: 'Етап 7. Бліц', en: 'Stage 7. Blitz' },
    rules: { uk: 'Швидкі питання одне за одним: таймер стартує сам через 2 секунди, і на відповідь лише 15 секунд. Не думайте довго! 1 бал за правильну відповідь.',
             en: 'Quick questions one after another: the timer starts by itself after 2 seconds, and you have just 15 seconds to answer. Don’t overthink! 1 point per correct answer.' } },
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
  { detail: true, first: true, ...F(2, 'Які штани були в Рона?', 'What trousers was Ron wearing?',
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
  { type: 'static',
    title: { uk: 'Розстав фільми за тривалістю', en: 'Rank the films by running time' },
    top: { uk: 'Найкоротший', en: 'Shortest' }, bottom: { uk: 'Найдовший', en: 'Longest' },
    items: [
      { name: { uk: '«В’язень Азкабану»', en: 'Prisoner of Azkaban' }, value: { uk: '2 год 22 хв', en: '2 h 22 min' } },
      { name: { uk: '«Філософський камінь»', en: 'Philosopher’s Stone' }, value: { uk: '2 год 32 хв', en: '2 h 32 min' } },
      { name: { uk: '«Келих вогню»', en: 'Goblet of Fire' }, value: { uk: '2 год 37 хв', en: '2 h 37 min' } },
      { name: { uk: '«Таємна кімната»', en: 'Chamber of Secrets' }, value: { uk: '2 год 41 хв', en: '2 h 41 min' } },
    ] },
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
  { ...F(2, 'Що Гаррі завжди носить на обличчі?', 'What does Harry always wear on his face?', ['Монокль', 'A monocle'], ['Круглі окуляри', 'Round glasses'], ['Карнавальну маску', 'A carnival mask'], ['Накладні вуса', 'A fake moustache']) },
  { ...F(4, 'Яке заклинання обеззброює суперника?', 'Which spell disarms an opponent?', ['Ступефай', 'Stupefy'], ['Люмос', 'Lumos'], ['Акціо', 'Accio'], ['Експеліармус', 'Expelliarmus']) },
  { ...F(1, 'Якого кольору волосся в усієї родини Візлі?', 'What colour is the whole Weasley family’s hair?', ['Руде', 'Ginger'], ['Зелене', 'Green'], ['Біле, як сніг', 'Snow-white'], ['У горошок', 'Polka-dot']) },
  { ...F(3, 'Що найбільше хотів отримати Добі, щоб стати вільним?', 'What did Dobby need to receive to become free?', ['Пиріжок', 'A pie'], ['Медаль', 'A medal'], ['Шкарпетку', 'A sock'], ['Котика', 'A kitten']) },
  { ...F(3, 'Що відкриває заклинання «Алогомора»?', 'What does the “Alohomora” spell open?', ['Портали', 'Portals'], ['Книги', 'Books'], ['Замки', 'Locks'], ['Холодильник', 'The fridge']) },
  { ...F(2, 'На чому літають, граючи у квідич?', 'What do players fly on in Quidditch?', ['На надувних матрацах', 'Inflatable mattresses'], ['На мітлах', 'Broomsticks'], ['На драконах', 'Dragons'], ['На парасольках', 'Umbrellas']) },
  { ...F(4, 'Хто викладає зілля в перших фільмах?', 'Who teaches Potions in the first films?', ['Макґонеґел', 'McGonagall'], ['Флитвік', 'Flitwick'], ['Люпин', 'Lupin'], ['Снейп', 'Snape']) },
  { ...F(1, 'Де жив Гаррі в домі Дурслів?', 'Where did Harry live in the Dursleys’ house?', ['У комірчині під сходами', 'In the cupboard under the stairs'], ['На даху', 'On the roof'], ['У гаражі з машиною', 'In the garage with the car'], ['У ванній', 'In the bathroom']) },
  { ...F(2, 'Що Гаррі ловить у квідичі?', 'What does Harry catch in Quidditch?', ['Квафл', 'The Quaffle'], ['Снич', 'The Snitch'], ['Бладжер', 'A Bludger'], ['Застуду', 'A cold']) },
  { ...F(3, 'Що робить Капелюх-розподілювач?', 'What does the Sorting Hat do?', ['Варить зілля', 'Brews potions'], ['Ловить снич', 'Catches the Snitch'], ['Розподіляє учнів по факультетах', 'Sorts students into houses'], ['Співає колискові Геґрідові', 'Sings Hagrid lullabies']) },
];

// ---------- Котел зіллєвара (без балів, перед фіналом) ----------
// Кожне зілля — своя риса й свій фон для відеодзвінків (media/bg-<id>.webp, іконка — media/potion-<id>.webp).
export const POTION_TIME = 120000;
export const POTIONS = [
  { id: 'bubbles', trait: 'laugh', color: '#9FE6FF',
    name: { uk: 'Еліксир Бульбашкового Сміху', en: 'Bubbling Laughter Elixir' },
    effect: { uk: 'Коли ти говориш, з рота вилітають райдужні мильні бульбашки, а всі довкола починають усміхатися.', en: 'When you speak, rainbow soap bubbles float out of your mouth and everyone around starts smiling.' },
    side: { uk: 'Кожна бульбашка лопається з тихим «хі-хі».', en: 'Every bubble pops with a tiny “tee-hee”.' } },
  { id: 'snow', trait: 'calm', color: '#DDEBFF',
    name: { uk: 'Настій Сніжної Тиші', en: 'Snowfall Stillness Draught' },
    effect: { uk: 'Довкола тебе тихо падає сніг, і жоден дедлайн більше не лякає.', en: 'Snow quietly falls around you, and no deadline can scare you any more.' },
    side: { uk: 'На віях з’являється легкий іній, а чай холоне за секунду.', en: 'A light frost settles on your eyelashes, and tea goes cold in a second.' } },
  { id: 'sparks', trait: 'energy', color: '#FFD24A',
    name: { uk: 'Зілля Феєрверкового Дедлайну', en: 'Firework Deadline Potion' },
    effect: { uk: 'Тиждень роботи за один вечір, а з кінчиків пальців летять золоті іскри.', en: 'A week’s work in one evening, with golden sparks flying from your fingertips.' },
    side: { uk: 'Волосся стоїть дибки, ніби після польоту на мітлі.', en: 'Your hair stands on end as if you’d just flown a broomstick.' } },
  { id: 'stars', trait: 'wisdom', color: '#B9A8FF',
    name: { uk: 'Відвар Зоряного Розуму', en: 'Starlit Mind Brew' },
    effect: { uk: 'Над головою спалахують сузір’я, і ти знаєш відповідь на будь-яке питання квізу.', en: 'Constellations light up above your head, and you know the answer to every quiz question.' },
    side: { uk: 'Кожне речення починаєш зі слів «Цікавий факт…».', en: 'Every sentence starts with “Fun fact…”.' } },
  { id: 'fireflies', trait: 'cozy', color: '#FFB760',
    name: { uk: 'Еліксир Теплих Вогників', en: 'Warm Glow Elixir' },
    effect: { uk: 'Довкола кружляють теплі світлячки, і в кімнаті стає затишно, як біля каміна.', en: 'Warm fireflies circle around you, and the room gets as cosy as a fireside.' },
    side: { uk: 'Непереборне бажання вдягнути шкарпетки з оленями.', en: 'An irresistible urge to put on reindeer socks.' } },
  { id: 'luck', trait: 'luck', color: '#7EDC8B',
    name: { uk: 'Відвар Золотої Конюшини', en: 'Golden Clover Brew' },
    effect: { uk: 'Тобі весь день щастить: зелене світло на кожному світлофорі й найкращий подарунок від Таємного Санти.', en: 'You’re lucky all day: green lights at every crossing and the best gift from Secret Santa.' },
    side: { uk: 'У кишенях знаходиш золоті монетки, яких там не було.', en: 'You find gold coins in your pockets that weren’t there before.' } },
  { id: 'mist', trait: 'mystery', color: '#8E93B8',
    name: { uk: 'Зілля Срібного Туману', en: 'Silver Mist Potion' },
    effect: { uk: 'Тебе огортає срібний туман: камера сама вимикається, коли ти доїдаєш піцу.', en: 'A silver mist wraps around you: your camera switches itself off while you finish your pizza.' },
    side: { uk: 'Іноді ти зникаєш і з робочих чатів теж.', en: 'Sometimes you vanish from work chats too.' } },
  { id: 'phoenix', trait: 'courage', color: '#FF7A45',
    name: { uk: 'Відвар Фенікса', en: 'Phoenix Brew' },
    effect: { uk: 'Довкола тебе ширяє вогняне пір’я, і ти першим кажеш: «Я можу презентувати!»', en: 'Fiery feathers drift around you, and you’re the first to say: “I can present!”' },
    side: { uk: 'Від тебе тепло, як від печі, і всі сідають ближче.', en: 'You’re as warm as a stove, so everyone sits closer.' } },
  { id: 'tangerine', trait: 'festive', color: '#FF9A3C',
    name: { uk: 'Еліксир Мандаринового Дива', en: 'Tangerine Wonder Elixir' },
    effect: { uk: 'Довкола літають мандаринки й гірлянди, і будь-який вівторок стає 31 грудня.', en: 'Tangerines and garlands float around you, and any Tuesday turns into New Year’s Eve.' },
    side: { uk: 'Пахнеш мандаринками до самого Різдва.', en: 'You smell of tangerines until Christmas.' } },
  { id: 'butterflies', trait: 'team', color: '#F38FC0',
    name: { uk: 'Зілля Крилатої Дружби', en: 'Winged Friendship Potion' },
    effect: { uk: 'Довкола пурхають сяйливі метелики, і всі зустрічі закінчуються на п’ять хвилин раніше.', en: 'Glowing butterflies flutter around you, and every meeting ends five minutes early.' },
    side: { uk: 'Раптове бажання зробити спільне фото з усією командою.', en: 'A sudden urge to take a group photo with the whole team.' } },
];
// Інгредієнти: emoji, колір і бали рис (визначають зілля)
export const INGREDIENTS = [
  { id: 'feather', e: '🪶', c: '#E0653A', name: { uk: 'Перо фенікса', en: 'Phoenix feather' }, t: { courage: 3, energy: 1 } },
  { id: 'tear', e: '💧', c: '#CFE3FF', name: { uk: 'Сльоза єдинорога', en: 'Unicorn tear' }, t: { luck: 2, calm: 2 } },
  { id: 'moss', e: '🌿', c: '#7FCFC0', name: { uk: 'Крижаний мох', en: 'Frost moss' }, t: { calm: 3, mystery: 1 } },
  { id: 'moon', e: '🌙', c: '#B3A9EC', name: { uk: 'Місячний пил', en: 'Moon dust' }, t: { wisdom: 3, mystery: 1 } },
  { id: 'peel', e: '🍊', c: '#F29A2E', name: { uk: 'Мандаринова шкірка', en: 'Tangerine peel' }, t: { festive: 3, laugh: 1 } },
  { id: 'root', e: '🥕', c: '#8A6A3F', name: { uk: 'Корінь мандрагори', en: 'Mandrake root' }, t: { courage: 2, wisdom: 1 } },
  { id: 'wand', e: '✨', c: '#FFD84A', name: { uk: 'Іскри з палички', en: 'Wand sparks' }, t: { energy: 3, laugh: 1 } },
  { id: 'shadow', e: '🌑', c: '#4A4560', name: { uk: 'Тіньовий пил', en: 'Shadow dust' }, t: { mystery: 3 } },
  { id: 'cinnamon', e: '🪵', c: '#B0603A', name: { uk: 'Кориця з ярмарку', en: 'Fair cinnamon' }, t: { cozy: 3, festive: 1 } },
  { id: 'rose', e: '🌹', c: '#D4567A', name: { uk: 'Зимова троянда', en: 'Winter rose' }, t: { team: 2, cozy: 1 } },
  { id: 'coffee', e: '☕', c: '#5A3A28', name: { uk: 'Кава нічного сторожа', en: 'Night-watch coffee' }, t: { energy: 2, wisdom: 1 } },
  { id: 'scale', e: '🐉', c: '#3F8F5A', name: { uk: 'Луска дракона', en: 'Dragon scale' }, t: { courage: 2, luck: 1 } },
  { id: 'flake', e: '❄️', c: '#F4F8FF', name: { uk: 'Сніжинка з вежі', en: 'Tower snowflake' }, t: { calm: 2, festive: 1 } },
  { id: 'honey', e: '🍯', c: '#E8B54A', name: { uk: 'Мед чарівних бджіл', en: 'Enchanted honey' }, t: { cozy: 2, team: 1 } },
  { id: 'foam', e: '🫧', c: '#BFEFFF', name: { uk: 'Мильна піна русалки', en: 'Mermaid foam' }, t: { laugh: 3, calm: 1 } },
  { id: 'star', e: '⭐', c: '#FFF2A8', name: { uk: 'Зоряний пил', en: 'Star dust' }, t: { wisdom: 2, luck: 1 } },
  { id: 'wing', e: '🦋', c: '#F7A8D8', name: { uk: 'Крило метелика', en: 'Butterfly wing' }, t: { team: 3, laugh: 1 } },
  { id: 'clover', e: '🍀', c: '#6FD07D', name: { uk: 'Чотирилиста конюшина', en: 'Four-leaf clover' }, t: { luck: 3 } },
  { id: 'ember', e: '🔥', c: '#FF8A3D', name: { uk: 'Вуглинка саламандри', en: 'Salamander ember' }, t: { courage: 1, energy: 2, cozy: 1 } },
  { id: 'bell', e: '🔔', c: '#E9C77E', name: { uk: 'Дзвіночок з ялинки', en: 'Tree bell' }, t: { festive: 2, team: 1 } },
];
