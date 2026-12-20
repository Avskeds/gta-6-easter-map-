"use strict";

const data = JSON.parse(document.getElementById("catalog").textContent);
const loot = JSON.parse(document.getElementById("point-rewards").textContent);
const discoveries = JSON.parse(document.getElementById("discovery-data").textContent);
data.entries.push(...discoveries.extra);

// Editorial shortlist, one entry per discovery chain. Rank and reason are not a game guarantee.
const topPicks = [
  [
    "vice-city-portal-001",
    "Портал в Vice City 2002: целая цепочка с узнаваемым финалом.",
    "https://www.youtube.com/watch?v=gNMTCbS8Ytg"
  ],
  [
    "random-event-589",
    "Ночная встреча с НЛО не заканчивается похищением.",
    "https://www.youtube.com/watch?v=zndq9883JDw"
  ],
  [
    "easter-egg-075",
    "Ночная история у маяка с призрачным кораблём и особым ножом.",
    "https://www.videogameschronicle.com/guide/gta-6-cursed-knife-ghost-ship-easter-egg-walkthrough/"
  ],
  [
    "players-hyde-island-lucia-bomb-collar-hunt",
    "Необычное самостоятельное испытание за Люсию на острове.",
    "https://www.youtube.com/watch?v=MjGWFe81n5I"
  ],
  [
    "random-event-409",
    "Случайная встреча с болотным Бигфутом в цепочке Кирка.",
    "https://www.youtube.com/watch?v=D7KLT5aMvvk"
  ],
  [
    "easter-egg-072",
    "Пёс сам катается на гидроцикле и может отвезти на свой остров.",
    "https://www.youtube.com/watch?v=KPmMFfUvslg"
  ],
  [
    "easter-egg-010",
    "Отсылка к Silent Hill спрятана внутри гостиницы, а не только на вывеске.",
    "https://www.youtube.com/watch?v=jKoT95Pu2YA"
  ],
  [
    "game:russo-memorial",
    "Одна точка входа в цепочку с мемориалом, тайниками и бункерами.",
    "https://www.youtube.com/watch?v=Xl0cSscFAkE"
  ],
  [
    "easter-egg-235",
    "Дорога действительно играет знакомую мелодию пейджера GTA III.",
    "https://www.youtube.com/watch?v=hWhARJTxVqU"
  ],
  [
    "standout-vehicle-086",
    "Не просто отсылка к «Форсажу»: зелёную Penumbra FF можно забрать.",
    "https://x.com/brewski77/status/2123437997068611884"
  ],
  [
    "easter-egg-003",
    "Две детали в одной локации отсылают к сериалу «Декстер».",
    "https://www.youtube.com/watch?v=V9JgeA64VYE&t=97s"
  ],
  [
    "easter-egg-275",
    "Нефритовую маску Undead Nightmare можно увидеть на картинах.",
    "https://www.reddit.com/r/GTA6/comments/1ylvdpo/undead_nightmare_reference/"
  ],
  [
    "easter-egg-044",
    "Отсылка к Super Mario, которую легко узнать на месте.",
    "https://www.youtube.com/watch?v=VBzw9tsKUwI"
  ]
];
const topRank = new Map(topPicks.map(([id, reason, evidence], i) => [id, {rank: i + 1, reason, evidence}]));

// Walkthroughs for featured atlas entries. Evidence is merged into existing card sources.
const topWalkthroughs = {
  "game:russo-memorial": [
    "Днём у Friends of Freedom Memorial в восточной части Downtown поговори с Хосе Бермудесом.",
    "Зайди к нему на NW 4th Ave, осмотри фото Sharktooth Island и прослушай запись.",
    "Открой бункер на Sharktooth Island кодом 010317.",
    "Включи питание, проверь ящик стола и телефон. Код сейфа 2975: внутри пистолет Руссо и подсказка ко второму бункеру.",
    "К западу от Big Pine найди кодовую панель на дереве возле люка и введи 085355.",
    "Включи питание и открой главные двери из комнаты управления."
  ],
  "easter-egg-235": [
    "Выезжай на I‑297 южнее Millport к отмеченному месту возле Exit 1.",
    "Езжай на запад по ребристым насечкам у центрального разделителя. Держи колёса на насечках и набери около 70 миль/ч.",
    "Убавь радио, чтобы услышать мелодию пейджера GTA III. Не слышно? Проедь участок ещё раз в направлении, показанном в источнике."
  ],
  "standout-vehicle-086": [
    "Найди особняк севернее перекрёстков на Vespucci Island и подойди с запада.",
    "Вскрой боковую дверь справа от гаража и отключи сигнализацию слева.",
    "Открой ворота, сядь в зелёную Penumbra FF и выезжай.",
    "Чтобы оставить машину себе, зарегистрируй её у Мозеса или в Pay ’n’ Spray. Проверь, что в гараже есть место."
  ],
  "easter-egg-003": [
    "Найди Trinity Apartments на берегу Washington Island.",
    "Поднимись по винтовой лестнице к угловой квартире. Дверь заперта, внутрь заходить не нужно.",
    "По наружной лестнице сзади заберись на крышу и осмотри набор предметов.",
    "Спустись на причал: там белая Lure Predator L35P, отсылка к лодке Декстера."
  ],
  "easter-egg-275": [
    "На северном изгибе дороги Rialto / Vespucci найди дом с арочным входом и гаражом слева.",
    "В гаражной мастерской поверни налево к лампе и мольберту.",
    "Посмотри на портрет женщины в оранжевом и маску поверх картины. Второй портрет стоит на полу рядом. Маску забирать не нужно."
  ],
  "easter-egg-044": [
    "Иди к руинам Lawton Co. Paper Mill у реки к юго-западу от Moreau.",
    "Найди синий брезент, взаимодействуй с предметом на нём, затем посмотри вверх: появится контур блока.",
    "Поднимись по обломкам и доскам, прыгни снизу под край блока.",
    "Подбери выпавшие кепки J и L. Вторая будет доступна в гардеробе."
  ],
  "vice-city-portal-001": [
    "Играй за Джейсона. Поднимись в верхнюю комнату Badger R&D Tower на Key Lento, потяни рычаг и нажми противоположную кнопку. На телевизоре должен появиться CLUB MALIBU.",
    "Не меняй героя, не используй быстрое перемещение, RydeMe или автовождение. Пройди подстанции 01–12 по порядку. Чтобы увидеть все метки, выключи «Топ» и набери «Портал Vice City 2002» в поиске.",
    "Переключатели по порядку: D, D, точка, A, точка, A, A, A, точка, W, D, W. Ориентиры и нужные переключатели указаны в карточках.",
    "После SMS U‑235 REACTOR2 19‑06 в одиночку приезжай за Джейсона к Reactor 2 станции LPL Turtle Head между 19:00 и 06:00. Потяни рычаг слева от двери и войди в портал.",
    "В Malibu Club поговори с Кентом Полом. Вернуться можно через его портал."
  ],
  "random-event-589": [
    "Ночью найди за Starlet Motel брошенную машину с включёнными фарами.",
    "Иди по следу одежды к синему свету, помоги женщине и возвращайся к машине.",
    "Спи тем же героем, которого похитили, пока не запустится нужный сон. У порталов посчитай белые штрихи в каждой из четырёх групп над клавиатурой, слева направо. Это твой код: чужой не копируй.",
    "На Abandoned Site на Boundary Rd к югу от Hamlet пройди через серые двойные двери, поверни вниз налево, введи код и спустись.",
    "В комнате управления включи четыре зелёных индикатора и потяни рычаг. Возьми молоко за левой дверью, вставь в установку за правой и вынеси пришельца."
  ],
  "players-hyde-island-lucia-bomb-collar-hunt": [
    "Играя за Люсию, доберись в одиночку на лодке с Moreau River до берега Hyde Island.",
    "Сойди на берег и пройди немного пешком, чтобы запустить сцену. Метка на карте показывает остров, не точное место срабатывания.",
    "В испытании собери припасы и переживи охоту. Если хочешь сохранить уникальную FF‑50, забери её до ухода.",
    "Иди по метке к лодочному сараю и проверь сумку в лодке."
  ],
  "easter-egg-075": [
    "Ночью доберись на лодке до маяка на Little Hardin Island. Поднимись на верхнюю площадку и посмотри сцену.",
    "Спустись и переверни фото у подножия лестницы. Затем прочитай журнал у камина в заброшенном доме к западу от маяка.",
    "Возьми акваланг с рыбацкой лодки на северной оконечности острова. У скал к востоку нырни к затонувшей лодке и забери Cursed Knife.",
    "Вернись на маяк ночью и посмотри в бинокль на северо-восток."
  ],
  "random-event-409": [
    "Прочти объявление на стене Skeeter’s в Hamlet и позвони Кирку из контактов.",
    "Ночью встреться у Pelican River к западу от Hamlet. Следуй за дроном с фонариком, осмотри следы и вырезанную фигуру.",
    "После сообщения Кирка найди три фигуры на деревьях в Pelican Valley.",
    "После нового сообщения встреться ночью у Cottonmouth Lake и продолжай по задачам с вертолётом. Если метки ещё нет, продвинься по сюжету."
  ],
  "easter-egg-072": [
    "Когда Джейсону доступна лодка, выйди в воды Gambit Bay к западу от Key Lento. Метка на карте служит ориентиром.",
    "Отплыви от лодки и берега вплавь. Дождись пса на гидроцикле: встреча случайная. Если услышал лай, попробуй найти пса через Focus и выбрать Praise.",
    "Садись сзади и не спрыгивай у первой суши. Досиди до Dog Island, иди за псом и подбери выкопанный кошелёк."
  ],
  "easter-egg-010": [
    "Войди с задней стороны отеля в Crosstown: NW 8th St, западнее Pizza Pete.",
    "Оставь сейф на потом. Поднимись наверх, дождись открытия двери и иди дальше по лестнице.",
    "Увидев надпись «Get Out», попробуй вернуться вниз. Затем выйди на крышу и прочти записку.",
    "Вернись к сейфу за стойкой на первом этаже и введи 955214. На верхнем этаже также можно найти стальную трубу."
  ]
};
const walkthroughSources = {
  "game:russo-memorial": [
    "Shacknews · цепочка Руссо",
    "https://www.shacknews.com/article/151727/president-russo-assassination-conspiracy-gta6"
  ],
  "standout-vehicle-086": [
    "VGC · как забрать и зарегистрировать Penumbra FF",
    "https://www.videogameschronicle.com/guide/gta-6-find-steal-paul-walkers-car-fast-furious/"
  ],
  "easter-egg-044": [
    "VGC · как получить кепки Марио и Луиджи",
    "https://www.videogameschronicle.com/guide/gta-6-where-to-find-the-mario-luigi-hats/"
  ],
  "vice-city-portal-001": [
    "VGC · порядок подстанций и финал в Malibu Club",
    "https://www.videogameschronicle.com/guide/gta-6-vice-city-retro-easter-egg-walkthrough-rewards/"
  ],
  "random-event-589": [
    "Rare Thief · вся цепочка похищения",
    "https://rarethief.com/gta-vi-alien-abduction-guide/"
  ],
  "players-hyde-island-lucia-bomb-collar-hunt": [
    "Видео · прохождение Hyde Island",
    "https://www.youtube.com/watch?v=eNFBd_Jctts"
  ],
  "easter-egg-075": [
    "Видео · маяк, корабль и Cursed Knife",
    "https://www.youtube.com/watch?v=mJOSG20q5dE"
  ],
  "random-event-409": [
    "GTA Culture · цепочка Кирка от листовки до Cottonmouth Lake",
    "https://gtaculture.com/guides/gta-6-bigfoot-skunk-ape"
  ],
  "easter-egg-010": [
    "Push Square · прохождение Marbelle Hotel",
    "https://www.pushsquare.com/guides/gta-6-haunted-hotel-walkthrough"
  ]
};

const correctionRows = [
  [
    "easter-egg-235",
    "Музыкальная дорога I‑297",
    "Musical Road",
    "Millport",
    "I‑297",
    "Проедь по ребристой полосе на отмеченном участке. Прислушайся: дорожные насечки воспроизводят мелодию пейджера из GTA III.",
    624.58,
    212.7,
    "https://www.youtube.com/watch?v=u8BoPZq8XaU"
  ],
  [
    "easter-egg-275",
    "Нефритовая маска из Undead Nightmare",
    "Red Dead Redemption: Undead Nightmare Paintings",
    "Vice City",
    "Rialto / Vespucci",
    "Зайди в гаражную художественную мастерскую и посмотри на картины с нефритовой маской. Это отсылка на картине, а не переключатель режима зомби.",
    718.02,
    463.08,
    "https://allgtaworld.com/guides/gta-6-rialto-jade-mask-paintings-undead-nightmare"
  ],
  [
    "hidden-package-029",
    "Фламинго во дворе Key Lento",
    "Cocaine Flamingo",
    "Leonida Keys",
    "Key Lento",
    "Осмотри левую часть переднего двора. В режиме Focus фигурка подсвечивается.",
    574.03,
    848.3
  ],
  [
    "cocaine-flamingo-066",
    "Фламинго между контейнерами",
    "Cocaine Flamingo",
    "",
    "",
    "Ищи полузатопленную фигурку между двумя грузовыми контейнерами.",
    407.46,
    109.79
  ],
  [
    "cocaine-flamingo-067",
    "Фламинго у угла здания",
    "Cocaine Flamingo",
    "",
    "",
    "Осмотри наружный угол здания в точке на карте.",
    264.71,
    567.57
  ],
  [
    "cocaine-flamingo-068",
    "Фламинго на тренировочном поле для гольфа",
    "Cocaine Flamingo",
    "",
    "",
    "Ищи фигурку на площадке для отработки ударов на гольф-поле.",
    342.86,
    327.71
  ]
];

// Coordinate/description adaptation from Open GTA 6 Map, CC BY 4.0.
// https://github.com/fbritoferreira/gta6 · https://creativecommons.org/licenses/by/4.0/
// Upstream removed hidden-package-024 as an incorrect position; do not recycle its progress ID.
data.entries = data.entries.filter(row => row.id !== "hidden-package-024");
const existingIds = new Set(data.entries.map(row => row.id));
for (const [id, name, originalName, region, area, clue, x, y, walkthrough] of correctionRows) {
  if (existingIds.has(id)) continue;
  const isEgg = id.startsWith("easter-egg-");
  const sources = [{label: "Open GTA 6 Map · CC BY 4.0", url: "https://fbritoferreira.github.io/gta6/?id=" + id}];
  if (walkthrough) sources.unshift({label: "Прохождение / место на карте", url: walkthrough});
  data.entries.push({
    id, name, originalName, region, area, clue, x, y, note: "", sources, code: null,
    kind: isEgg ? "egg" : "collectible", status: isEgg ? "verified" : "community",
    ...(isEgg ? {} : {collection: "flamingo", modeOnly: "collections"})
  });
}
discoveries.eggs["easter-egg-235"] ||= {type: "encounter", label: "Мелодия пейджера GTA III"};
discoveries.eggs["easter-egg-275"] ||= {type: "encounter", label: "Картины с нефритовой маской"};
for (const row of data.entries) {
  const featured = topRank.get(row.id);
  if (!featured) continue;
  const guideSource = walkthroughSources[row.id];
  row.sources = [
    ...(guideSource ? [{label: guideSource[0], url: guideSource[1]}] : []),
    {label: "Подтверждение находки", url: featured.evidence},
    ...(row.sources || [])
  ];
  if (row.id === "players-hyde-island-lucia-bomb-collar-hunt") {
    row.note = "Метка показывает район события на Hyde Island, а не гарантированную точку срабатывания.";
  }
}

const kinds = {
  egg: ["Пасхалки", "Пасхалка"], mystery: ["Загадки", "Загадка или подсказка"],
  safe: ["Сейфы вне банков", "Сейф"], garage: ["Гаражи", "Гараж"], door: ["Двери", "Замок или дверь"], vehicle: ["Авто", "Уникальное авто"],
  collectible: ["Коллекции", "Коллекционный предмет"],
  bank: ["Банки", "Банковское ограбление"]
};
const states = {
  verified: "Сверено по источникам",
  random: "Условия по прохождению",
  disputed: "Есть расхождения",
  community: "По данным игроков"
};
const pointIndex = new Map(data.entries.map(row => [row.id, row]));
const lockKinds = new Set(["safe", "garage", "door"]);
const svg = document.getElementById("atlas");
const markerLayer = document.getElementById("markers");
const list = document.getElementById("resultList");
const detail = document.getElementById("detail");
const detailDock = document.getElementById("detailDock");
const mobileDetail = document.getElementById("mobileDetail");
const mobile = window.matchMedia("(max-width: 700px)");
const coarse = window.matchMedia("(pointer: coarse)");
const atlasLayout = document.getElementById("atlasLayout");
const viewOptions = [...document.querySelectorAll(".view-option")];
const mapQty = document.getElementById("mapQty");
const listQty = document.getElementById("listQty");
const search = document.getElementById("query");
const region = document.getElementById("region");
const verification = document.getElementById("verification");
const unseen = document.getElementById("unseen");
const summary = document.getElementById("summary");
const summaryExtra = document.getElementById("summaryExtra");
const filterBox = document.getElementById("filters");
const mapPanel = document.getElementById("mapPanel");
const rewardFilter = document.getElementById("rewardFilter");
const filterDialog = document.getElementById("filterDialog");
const filterToggle = document.getElementById("filterToggle");
const filterFields = document.getElementById("filterFields");
const filterCount = document.getElementById("filterCount");
const filterResultsCount = document.getElementById("filterResultsCount");
const discoveryModes = document.getElementById("discoveryModes");
const discoveryOptions = {
  collections: document.getElementById("collectionOptions"),
  cars: document.getElementById("carOptions"),
  cash: document.getElementById("cashOptions"),
  eggs: document.getElementById("eggOptions"),
  secrets: document.getElementById("secretOptions"),
  banks: document.getElementById("bankOptions")
};
const minimumCash = document.getElementById("minimumCash");
const cashMethod = document.getElementById("cashMethod");
const eggOutcome = document.getElementById("eggOutcome");
const hasCarPhoto = document.getElementById("hasCarPhoto");
const ownCarOnly = document.getElementById("ownCarOnly");
const secretObject = document.getElementById("secretObject");
const collectionType = document.getElementById("collectionType");
const bankType = document.getElementById("bankType");
const filterMapAction = document.getElementById("filterMapAction");
const filterActionLabel = document.getElementById("filterActionLabel");
const viewSwitch = document.getElementById("viewSwitch");
const masthead = document.querySelector(".masthead");
const toolbar = document.querySelector(".controls");
const mapAttribution = mapPanel.querySelector(".map-caption");
if (mapAttribution) {
  mapAttribution.append(" · ", node("a", {
    href: "https://creativecommons.org/licenses/by/4.0/", target: "_blank", rel: "noopener noreferrer"
  }, "CC BY 4.0"));
  mapAttribution.title = "Карта адаптирована из Open GTA 6 Map; здания, трассы и ориентиры видны при приближении.";
}
const topMode = node("button", {type: "button", class: "discovery-mode", "data-discovery": "top",
  "aria-pressed": "false"}, "★ Топ пасхалок");
discoveryModes.insertBefore(topMode, discoveryModes.children[1]);
const topShortcut = node("button", {type: "button", class: "discovery-mode top-shortcut",
  "aria-pressed": "false"}, "★ Топ пасхалок");
filterToggle.after(topShortcut);
const updateDate = document.querySelector(".date strong");
if (updateDate) updateDate.textContent = "21 декабря 2026";
const progressKey = "leonida-atlas-visited-2026-12-06";
const {view, setMap, centerMap, resetMap, fitMap, zoomAt, resizeMap} = createAtlasViewport({
  svg, mapPanel, mobile, points: data.entries, requestMap
});
let progress = new Set();
let visible = [];
let chosen = null;
let chosenGroup = null;
let detailOpen = false;
let detailKey = null;
let category = "";
let discovery = "";
let mapContext = "filtered";
const portalRows = data.entries.filter(row => /^vice-city-portal-\d{3}$/.test(row.id) && hasPoint(row));
const mapScope = node("button", {type: "button", class: "map-scope", hidden: ""}, "Показать все точки");
mapPanel.append(mapScope);
mapScope.addEventListener("click", () => {
  mapContext = mapContext === "filtered" ? "all" : "filtered";
  closeCard();
  updateMapScope();
});
let scheduled = 0;
let detailedBasemap = null;
let listLimit = 90;

function node(tag, settings = {}, label = "") {
  const item = document.createElement(tag);
  Object.entries(settings).forEach(([key, value]) => item.setAttribute(key, value));
  item.textContent = label;
  return item;
}

function shape(tag, settings = {}) {
  const item = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(settings).forEach(([key, value]) => item.setAttribute(key, value));
  return item;
}

try {
  const savedProgress = JSON.parse(localStorage.getItem(progressKey) || "[]");
  if (Array.isArray(savedProgress)) progress = new Set(savedProgress);
} catch {}

for (const [kind, label] of [["", "Все"], ...Object.entries(kinds).filter(([key]) => !["vehicle", "bank", "collectible"].includes(key)).map(([key, names]) => [key, names[0]])]) {
  const filter = node("button", {type: "button", class: "filter kind-" + (kind || "all"), "aria-pressed": kind === "", "data-category": kind});
  if (kind) filter.append(node("span", {class: "dot", "aria-hidden": true}));
  filter.append(document.createTextNode(label));
  filterBox.append(filter);
  filter.addEventListener("click", () => setCategory(kind));
}

function setCategory(kind, refresh = true) {
  category = kind;
  for (const option of filterBox.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", option.dataset.category === category);
  }
  if (refresh) filterResults();
}

const regionList = [...new Set(data.entries.map(row => row.region))].filter(Boolean).sort((a, b) => a.localeCompare(b));
for (const name of regionList) region.append(node("option", {value: name}, name));

function normalize(text) {
  return String(text || "").toLowerCase().normalize("NFKC").replaceAll("ё", "е").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

for (const row of data.entries) {
  const entryLoot = loot[row.id] || {};
  const car = discoveries.cars[row.id];
  const money = discoveries.cash[row.id];
  const egg = discoveries.eggs[row.id];
  row.searchIndex = normalize([row.name, row.originalName, row.kind, discoveries.collections[row.collection]?.name, kinds[row.kind][1], row.region, row.area, row.clue, row.code, row.tags, egg?.label || entryLoot.reward, entryLoot.contents,
    car?.model, car?.variant, money?.max, money && cashAmount(money), egg?.label, row.audit?.location, row.audit?.loot, row.audit?.nearby, ...(row.aliases || [])].join(" "));
}

function filterResults() {
  const words = normalize(search.value).split(" ").filter(Boolean);
  visible = data.entries.filter(row =>
    (!category || row.kind === category && !(category === "safe" && row.audit?.bankNearby)) &&
    (!region.value || row.region === region.value) &&
    matchesDiscovery(row) &&
    matchesStatus(row) &&
    (!rewardFilter.checked || hasKnownReward(row)) &&
    (!unseen.checked || !progress.has(row.id)) &&
    words.every(word => row.searchIndex.includes(word))
  );
  if (discovery === "top") visible.sort((a, b) => topRank.get(a.id).rank - topRank.get(b.id).rank);
  if (discovery === "cash" || discovery === "banks") visible.sort(compareCash);
  if (discovery === "secrets") visible.sort((a, b) => Number(a.audit?.object !== "safe") - Number(b.audit?.object !== "safe") ||
    Number(b.status === "verified") - Number(a.status === "verified"));
  if (discovery === "cars") visible.sort((a, b) => Number(Boolean(discoveries.photos[b.id])) - Number(Boolean(discoveries.photos[a.id])));
  const available = new Set((atlasLayout.dataset.view === "map" ? mapRows() : visible).map(row => row.id));
  if (chosen && !available.has(chosen.id)) chosen = null;
  if (chosenGroup) {
    chosenGroup.rows = chosenGroup.rows.filter(row => available.has(row.id));
    if (!chosenGroup.rows.length) chosenGroup = null;
  }
  const tuned = {
    cash: Number(Boolean(Number(minimumCash.value))) + Number(Boolean(cashMethod.value)),
    cars: Number(hasCarPhoto.checked) + Number(ownCarOnly.checked),
    eggs: Number(Boolean(eggOutcome.value)),
    secrets: Number(Boolean(secretObject.value)),
    collections: Number(Boolean(collectionType.value)),
    banks: Number(Boolean(bankType.value))
  };
  const activeFilters = [discovery, category, region.value, verification.value, rewardFilter.checked, unseen.checked].filter(Boolean).length + (tuned[discovery] || 0);
  filterCount.hidden = !activeFilters;
  filterCount.textContent = activeFilters;
  filterResultsCount.textContent = visible.length.toLocaleString("ru-RU");
  filterToggle.setAttribute("aria-label", activeFilters ? "Фильтры, выбрано " + activeFilters : "Фильтры");
  listLimit = 90;
  renderList();
  renderDetail();
  requestMap();
}

function mapRows() {
  if (mapContext === "portal") return portalRows;
  if (mapContext === "all") return data.entries.filter(row => !row.audit?.duplicateOf &&
    (!row.modeOnly || row.modeOnly === "collections") && (!unseen.checked || !progress.has(row.id)));
  return visible;
}

function updateMapScope() {
  mapScope.hidden = discovery !== "top" && mapContext === "filtered";
  mapScope.textContent = mapContext === "portal" ? "Маршрут Vice City · к фильтру" :
    mapContext === "all" ? "Все точки · к фильтру" : "Показать все точки";
  mapQty.textContent = mapRows().filter(hasPoint).length.toLocaleString("ru-RU");
}

function setDiscovery(mode) {
  mapContext = "filtered";
  discovery = mode;
  topShortcut.setAttribute("aria-pressed", mode === "top");
  for (const button of discoveryModes.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", button.dataset.discovery === mode);
  }
  for (const [key, element] of Object.entries(discoveryOptions)) element.hidden = key !== mode;
  filterMapAction.hidden = !mode;
  filterActionLabel.textContent = mode === "cash" || mode === "banks" ? "По сумме" : mode ? "Список" : "Готово";
  setCategory("", false);
  filterResults();
}

function matchesDiscovery(row) {
  if (row.audit?.duplicateOf) return false;
  if (discovery === "top") return topRank.has(row.id);
  if (discovery === "collections") return Boolean(row.collection && (!collectionType.value || row.collection === collectionType.value));
  if (row.modeOnly && row.modeOnly !== discovery) {
    if (row.modeOnly !== "collections" || discovery || !search.value.trim()) return false;
  }
  if (discovery === "secrets") {
    return row.audit?.type === "secret" && !row.audit.secretDuplicateOf && !row.audit.bankRelated && !row.audit.bankNearby &&
      (!secretObject.value || row.audit.object === secretObject.value);
  }
  if (discovery === "banks") return row.kind === "bank" && (!bankType.value || row.audit?.bankType === bankType.value);
  if (discovery === "cars") {
    const car = discoveries.cars[row.id];
    return Boolean(car && (!hasCarPhoto.checked || discoveries.photos[row.id]?.kind === "exact") &&
      (!ownCarOnly.checked || ["register", "missable", "reward"].includes(car.availability)));
  }
  if (discovery === "cash") {
    if (row.kind === "bank" || row.audit?.bankRelated || row.audit?.bankNearby) return false;
    const money = discoveries.cash[row.id];
    if (!money || (Number(minimumCash.value) && !(money.max >= Number(minimumCash.value)))) return false;
    return !cashMethod.value || cashMethod.value === cashRoute(money);
  }
  if (discovery === "eggs") {
    const egg = discoveries.eggs[row.id];
    return Boolean(egg && egg.scope !== "collectible" && !egg.duplicateOf && (!eggOutcome.value || egg.type === eggOutcome.value));
  }
  return true;
}

function hasKnownReward(row) {
  const egg = discoveries.eggs[row.id];
  if (egg && discovery === "eggs") return egg.type === "loot";
  return Boolean(row.collection || row.audit?.loot || discoveries.cars[row.id] || discoveries.cash[row.id] ||
    (egg ? egg.type === "loot" : loot[row.id]?.reward));
}

function cashRoute(money) {
  return money.type === "sale" || money.type === "quest" ? money.type : "cash";
}

function dollars(value) {
  return "$" + value.toLocaleString("ru-RU");
}

function cashAmount(money) {
  if (!Number.isFinite(money.max)) return "Сумма неизвестна";
  if (Number.isFinite(money.min) && money.min < money.max) return dollars(money.min) + "–" + dollars(money.max);
  if (money.type === "observed" || money.estimated) return "≈ " + dollars(money.max);
  if (money.type === "range") return "До " + dollars(money.max);
  return dollars(money.max);
}

function cashDescription(money) {
  if (money.unit === "marked") return "Меченые купюры, до обмена";
  if (money.type === "sale") return "После обмена или продажи";
  if (money.type === "quest") return "Награда за задание";
  if (!Number.isFinite(money.max)) return "Наличные";
  if (money.type === "observed") return "Сумма из прохождения";
  return "Наличные на месте";
}

function compareCash(a, b) {
  return (discoveries.cash[b.id]?.max ?? -1) - (discoveries.cash[a.id]?.max ?? -1);
}

function carImage(photo, alt, small = false) {
  const choices = [...new Set((small ? [photo.thumb, photo.url] : [photo.url, photo.thumb]).filter(Boolean))];
  const image = node("img", {src: choices[0], alt, loading: "lazy", decoding: "async", referrerpolicy: "no-referrer"});
  let choice = 0;
  image.addEventListener("error", () => {
    choice += 1;
    if (choices[choice]) image.setAttribute("src", choices[choice]);
    else image.hidden = true;
  });
  return image;
}

function carAvailability(car) {
  const labels = {
    register: "Можно сохранить", missable: "Можно пропустить", mission: "Для задания",
    subscription: "Доступ по подписке", reward: "Награда", reported: "По данным игроков", temporary: "Временно",
    spawn: "Особый спавн"
  };
  return labels[car.availability] || "";
}

function vehiclePanel(car, photo) {
  const section = node("section", {class: "vehicle-panel"});
  section.append(node("h3", {}, car.model));
  if (car.variant) section.append(node("p", {class: "vehicle-variant"}, car.variant));
  const availability = carAvailability(car);
  if (availability) section.append(statusChip(availability, car.availability === "missable" ? "random" : "access"));
  if (photo) {
    const figure = node("figure", {class: "vehicle-image"});
    const alt = photo.kind === "exact" ? car.model + " · " + car.variant : car.model;
    const image = carImage(photo, alt);
    figure.append(image);
    const caption = node("figcaption");
    const variant = node("span", {}, photo.kind === "exact" ? "Фото этого варианта" : "Фото модели, другой вариант");
    caption.append(variant);
    if (photo.page) {
      const credit = node("a", {href: photo.page, target: "_blank", rel: "noopener noreferrer"}, photo.credit || "Источник фото");
      caption.append(document.createTextNode(" · "), credit);
      image.addEventListener("load", () => {
        if (image.getAttribute("src") !== photo.thumb || photo.thumb === photo.url) return;
        if (photo.thumbPage) credit.href = photo.thumbPage;
        if (photo.thumbCredit) credit.textContent = photo.thumbCredit;
      });
    }
    image.addEventListener("error", () => { if (image.hidden) variant.textContent = "Смотреть фото в источнике"; });
    figure.append(caption);
    section.append(figure);
  } else {
    section.append(node("p", {class: "detail-ghost"}, "Фото варианта пока не найдено"));
  }
  return section;
}

function moneyPanel(money) {
  const section = node("section", {class: "money-panel"});
  section.append(node("h3", {}, cashDescription(money)), node("strong", {class: "cash-amount"}, cashAmount(money)));
  if (money.note) section.append(node("p", {}, money.note));
  return section;
}

function matchesStatus(row) {
  if (!verification.value) return true;
  if (verification.value === "fixed") return Boolean(row.code && row.status !== "disputed" && row.status !== "random");
  if (verification.value === "found") return progress.has(row.id);
  if (verification.value === "unfound") return !progress.has(row.id);
  return verification.value === row.status;
}

function areaLabel(row) {
  return [...new Set([row.area, row.region].filter(Boolean))].join(" · ");
}

function accessStatus(row) {
  if (row.kind === "bank") return row.audit?.bankType === "vault" ? "Глава 4 · после задания у кафе" : "После Credit Check";
  const info = [row.clue, row.note].filter(Boolean).join(" ");
  if (row.audit?.codeStatus === "elsewhere") return "Код для другого места";
  if (row.audit?.codeStatus === "none") return "Без кода";
  if (row.audit?.codeStatus === "variable" && !row.code) return "Код по подсказке в игре";
  if (row.code && row.status === "disputed") return "Код спорный";
  if (row.code) return "Есть код";
  if (/^(Код не нужен|Код не требуется|По отметке сообщества, код для этого сейфа не требуется)/i.test(info)) return "Без кода";
  if (row.status === "random") {
    if (/может меняться|отличается|различаться|варианты из отчётов|игроки видели|другой \d|сообщали \d/i.test(info)) return "Код меняется";
    return "Подсказка в игре";
  }
  if (lockKinds.has(row.kind)) return "Код не указан";
  return row.clue ? "Есть подсказка" : "";
}

function pointButton(row, className = "result-item") {
  const button = node("button", {type: "button", class: className + " kind-" + row.kind, "data-id": row.id});
  const text = node("span", {class: "point-text"});
  const local = areaLabel(row);
  const car = discoveries.cars[row.id];
  const photo = discoveries.photos[row.id];
  const money = discoveries.cash[row.id];
  const egg = discoveries.eggs[row.id];
  if (discovery === "cars" && car && photo) {
    button.classList.add("with-car-image");
    const thumb = node("span", {class: "car-thumb", "aria-hidden": "true"});
    thumb.append(carImage(photo, "", true));
    button.append(thumb);
  } else {
    button.append(node("span", {class: "dot", "aria-hidden": true}));
  }
  const title = discovery === "cars" && car ? car.model : row.name;
  const featured = discovery === "top" ? topRank.get(row.id) : null;
  text.append(node("strong", {}, featured ? featured.rank + ". " + title : title));
  if (featured) text.append(node("small", {class: "point-reward"}, featured.reason));
  if (discovery === "cars" && car?.variant) text.append(node("small", {class: "point-meta"}, car.variant));
  if (discovery === "cars" && car && carAvailability(car)) text.append(node("small", {class: "point-reward"}, carAvailability(car)));
  text.append(node("small", {class: "point-meta"}, [kinds[row.kind][1], local].filter(Boolean).join(" · ")));
  const outcome = (egg?.type === "encounter" ? "" : egg?.label || loot[row.id]?.reward) || discoveries.collections[row.collection]?.reward;
  if ((discovery === "cash" || discovery === "banks") && money) {
    text.append(node("small", {class: "cash-amount"}, cashAmount(money)));
    text.append(node("small", {class: "point-meta"}, cashDescription(money)));
  } else if (discovery === "eggs" && egg) {
    text.append(node("small", {class: egg.type === "encounter" ? "point-meta" : "point-reward"}, egg.label || outcome || "Награда не указана"));
  } else if (discovery === "secrets") {
    if (row.audit?.loot || outcome) text.append(node("small", {class: "point-reward"}, row.audit?.loot || outcome));
    if (row.audit?.location) text.append(node("small", {class: "point-meta"}, row.audit.location));
  } else if (outcome && discovery !== "cars") {
    text.append(node("small", {class: "point-reward"}, outcome));
  }
  const code = row.code && row.status !== "disputed" && row.code.length < 20 ? "Код " + row.code : accessStatus(row);
  const trail = [progress.has(row.id) ? "Найдено" : "", row.status === "disputed" ? "Есть расхождения" : "", code].filter(Boolean);
  if (trail.length) text.append(node("small", {class: "point-meta"}, trail.join(" · ")));
  button.append(text);
  return button;
}

function renderList() {
  const fragment = document.createDocumentFragment();
  for (const row of visible.slice(0, listLimit)) {
    const item = node("li");
    const button = pointButton(row);
    button.setAttribute("aria-pressed", chosen?.id === row.id);
    item.append(button);
    fragment.append(item);
  }
  if (visible.length > listLimit) {
    const item = node("li");
    const more = node("button", {type: "button", class: "result-item", "data-more": "1"}, "Показать ещё " + Math.min(90, visible.length - listLimit));
    more.style.display = "block";
    item.append(more);
    fragment.append(item);
  }
  if (!visible.length) fragment.append(node("li", {class: "result-sub"}, "Совпадений нет. Измените запрос или фильтры."));
  list.replaceChildren(fragment);
  const geocoded = visible.filter(hasPoint).length;
  updateMapScope();
  listQty.textContent = visible.length.toLocaleString("ru-RU");
  const headings = {top: "Топ пасхалок", collections: "Коллекции", cars: "Уникальные авто", cash: "Деньги вне банков", eggs: "Пасхалки и секреты", secrets: "Секретные сейфы и тайники", banks: "Банковские ограбления"};
  const baseCount = data.entries.filter(row => (!row.modeOnly || row.modeOnly === "collections" && search.value.trim()) && !row.audit?.duplicateOf).length;
  summary.textContent = (headings[discovery] || "Находки") + " · " + visible.length.toLocaleString("ru-RU") + (discovery ? "" : " из " + baseCount.toLocaleString("ru-RU"));
  const subtitle = discovery === "top" ? "Редакционная подборка · " : discovery === "cash" || discovery === "banks" ? "По верхней сумме · " :
    discovery === "cars" ? "С фото " + visible.filter(row => discoveries.photos[row.id]).length + " · " : "";
  summaryExtra.textContent = subtitle + geocoded.toLocaleString("ru-RU") + " на карте" + (visible.length > geocoded ? " · " + (visible.length - geocoded) + " без координат" : "");
}

function cardFrame(title, eyebrow, canGoBack = false) {
  const header = node("header", {class: "card-head"});
  const controls = node("div", {class: "card-head-controls"});
  if (canGoBack) {
    const back = node("button", {type: "button", class: "card-back"}, "К точкам рядом");
    back.addEventListener("click", () => {
      chosen = null;
      renderDetail();
      renderList();
      requestMap();
    });
    controls.append(back);
  }
  const close = node("button", {type: "button", class: "close-detail", "aria-label": "Закрыть карточку"}, "×");
  close.addEventListener("click", () => closeCard());
  controls.append(close);
  header.append(controls, eyebrow, node("h2", {id: "detailTitle"}, title));
  const content = node("div", {class: "detail-content"});
  detail.append(header, content);
  return {header, content};
}

function fact(label, value, className = "") {
  const item = node("div", {class: ("card-fact " + className).trim()});
  item.append(node("h3", {}, label), node("p", {class: value ? "" : "fact-unknown"}, value || "В источниках не указано"));
  return item;
}

function statusChip(label, tone, explanation = label) {
  return node("span", {class: "status-chip status-" + tone, title: explanation, "aria-label": explanation}, label);
}

function codePanel(row) {
  const section = node("section", {class: "code-panel"});
  section.append(node("h3", {}, row.status === "disputed" ? "Варианты кода" : "Код доступа"));
  const values = row.status === "disputed" ? [row.code] : row.code.split(/\s+[+/]\s+/);
  for (const value of values) {
    const line = node("div", {class: "code-line"});
    const code = node("strong", {class: "code-block"}, value);
    line.append(code);
    if (row.status !== "disputed") {
      const copy = node("button", {type: "button", class: "copy-code", "aria-label": "Скопировать код " + value}, "Копировать");
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(value);
          copy.textContent = "Скопировано";
        } catch {
          const selected = document.createRange();
          selected.selectNodeContents(code);
          window.getSelection().removeAllRanges();
          window.getSelection().addRange(selected);
          copy.textContent = "Код выделен";
        }
      });
      line.append(copy);
    }
    section.append(line);
  }
  return section;
}

function walkthroughPanel(row, steps, isOpen) {
  const panel = node("details", {class: "card-walkthrough"});
  panel.open = isOpen;
  const title = node("summary", {}, "Пошаговая инструкция");
  title.append(node("span", {class: "walkthrough-count"}, String(steps.length) + (steps.length < 5 ? " шага" : " шагов")));
  const sequence = node("ol");
  for (const step of steps) sequence.append(node("li", {}, step));
  panel.append(title, sequence);
  if (row.id === "vice-city-portal-001" && portalRows.length) {
    const route = node("button", {type: "button", class: "walkthrough-map"}, "Все 14 точек маршрута на карте");
    route.addEventListener("click", () => {
      mapContext = "portal";
      closeCard();
      showView("map");
      resizeMap();
      fitMap({
        minX: Math.min(...portalRows.map(point => point.x)), maxX: Math.max(...portalRows.map(point => point.x)),
        minY: Math.min(...portalRows.map(point => point.y)), maxY: Math.max(...portalRows.map(point => point.y))
      });
      mapPanel.scrollIntoView({block: "nearest"});
    });
    panel.append(route);
  }
  panel.addEventListener("toggle", () => {
    if (mobileDetail.open && panel.isConnected) updateSheetControl();
  });
  return panel;
}

function renderPointCard(row, walkthroughOpen = false) {
  const car = discoveries.cars[row.id];
  const secret = row.audit?.type === "secret" ? row.audit : null;
  const secretNames = {safe: "Секретный сейф", stash: "Скрытый тайник", lock: "Кодовая дверь"};
  const eyebrow = node("div", {class: "kind-name kind-" + row.kind}, secret ? secretNames[secret.object] || "Скрытый тайник" : kinds[row.kind][1]);
  const cardTitle = discovery === "cars" && car ? car.variant || car.model : row.name;
  const {header, content} = cardFrame(cardTitle, eyebrow, Boolean(chosenGroup));
  const featured = topRank.get(row.id);
  if (featured) content.append(fact("Почему в топе · #" + featured.rank, featured.reason));
  const steps = Object.hasOwn(topWalkthroughs, row.id) ? topWalkthroughs[row.id] : null;
  if (steps) content.append(walkthroughPanel(row, steps, walkthroughOpen));
  const local = areaLabel(row);
  if (local) header.append(node("p", {class: "card-location"}, local));

  const marked = progress.has(row.id);
  const statuses = node("div", {class: "card-statuses", "aria-label": "Статусы точки"});
  const access = accessStatus(row);
  const evidenceLabels = {verified: "Сверено", random: "В игре", disputed: "Спорно", community: "От игроков"};
  if (!(row.status === "random" && access) && !(row.status === "disputed" && access === "Код спорный")) {
    statuses.append(statusChip(evidenceLabels[row.status], row.status, states[row.status]));
  }
  if (access) statuses.append(statusChip(access, row.status === "disputed" ? "disputed" : "access"));
  statuses.append(statusChip(marked ? "Найдено" : "Не отмечено", marked ? "found" : "neutral"));
  if (row.audit?.mappingUnverified) statuses.append(statusChip("Точное место не подтверждено", "neutral"));
  else if (/ориентировоч|ближайшего ориентира|точка начала задания/i.test(row.note)) statuses.append(statusChip("Ориентир", "neutral"));
  header.append(statuses);

  const entryLoot = loot[row.id] || {};
  const money = discoveries.cash[row.id];
  const egg = discoveries.eggs[row.id];
  const collection = discoveries.collections[row.collection];
  if (secret?.location) content.append(fact("Где искать", secret.location));
  if (car) content.append(vehiclePanel(car, discoveries.photos[row.id]));
  if (money && !secret) content.append(moneyPanel(money));
  const facts = node("div", {class: "card-facts"});
  const instructions = car?.how || row.clue;
  const reward = secret?.loot || (egg?.type === "encounter" ? "" : egg?.label || entryLoot.reward) || collection?.reward;
  const contents = egg?.type === "encounter" ? egg.label || entryLoot.contents : entryLoot.contents;
  const scene = secret?.loot || contents === instructions ? "" : contents;
  const wasSame = reward && reward === scene;
  if (reward || !car && !money && egg?.type !== "encounter") {
    let rewardTitle = wasSame ? "Что внутри и что получишь" : "Что можно получить";
    if (secret?.loot) rewardTitle = "Что внутри";
    if (egg?.type === "unlock" && !secret?.loot) rewardTitle = "Что откроется";
    facts.append(fact(rewardTitle, reward, "reward-fact"));
  }
  if (!wasSame && (scene || lockKinds.has(row.kind) && !money && !car && !secret?.loot)) {
    const title = lockKinds.has(row.kind) ? "Что внутри" : "Что можно увидеть";
    facts.append(fact(title, scene));
  }
  if (secret?.nearby) facts.append(fact("Что лежит рядом", secret.nearby));
  if (facts.childElementCount) content.append(facts);
  if (money && secret) content.append(moneyPanel(money));
  if (row.code) content.append(codePanel(row));

  if (instructions && !steps) {
    const clue = node("section", {class: "card-instructions"});
    const title = car ? "Как забрать машину" : lockKinds.has(row.kind) ? "Как открыть или попасть внутрь" :
      egg?.type === "loot" ? "Как получить" : "Как найти";
    clue.append(node("h3", {}, title), node("p", {}, instructions));
    content.append(clue);
  }
  if (collection) {
    content.append(fact("Как собирать", collection.how), fact("О коллекции", collection.note));
    if (row.placePhoto) content.append(node("a", {class: "place-photo", href: row.placePhoto, target: "_blank", rel: "noopener noreferrer"}, "Посмотреть фото места ↗"));
  }
  if (row.note) content.append(node("p", {class: "detail-ghost"}, row.note));
  if (egg?.note && egg.note.trim() !== instructions?.trim() && egg.note.trim() !== row.note?.trim()) {
    content.append(node("p", {class: "detail-ghost"}, egg.note));
  }

  const sources = [...(row.sources || []), ...(collection?.sources || []), ...[entryLoot.source, car?.source, money?.source, egg?.source].filter(Boolean)];
  const unique = [...new Map(sources.filter(source => /^https?:\/\//i.test(source.url)).map(source => [source.url, source])).values()];
  if (unique.length) {
    const references = node("details", {class: "card-sources"});
    const links = node("ul");
    for (const source of unique) {
      const item = node("li");
      item.append(node("a", {href: source.url, target: "_blank", rel: "noopener noreferrer"}, source.label));
      links.append(item);
    }
    references.append(node("summary", {}, "Источники (" + unique.length + ")"), links);
    content.append(references);
  }

  const actions = node("div", {class: "actions card-actions"});
  const done = node("button", {type: "button", class: "found-action", "aria-pressed": marked}, marked ? "Найдено ✓" : "Отметить найденным");
  done.addEventListener("click", () => {
    if (progress.has(row.id)) progress.delete(row.id);
    else progress.add(row.id);
    try { localStorage.setItem(progressKey, JSON.stringify([...progress])); } catch {}
    filterResults();
    detail.querySelector(".found-action")?.focus({preventScroll: true});
  });
  actions.append(done);
  if (hasPoint(row) && atlasLayout.dataset.view === "list") {
    const show = node("button", {type: "button", class: "show-map"}, "На карте");
    show.addEventListener("click", () => {
      if (discovery === "top") mapContext = "all";
      closeCard(true);
      showView("map");
      resizeMap();
      centerOn(row);
      mapPanel.scrollIntoView({block: "nearest"});
    });
    actions.append(show);
  }
  detail.append(actions);
}

function renderGroupCard(group) {
  const label = node("div", {class: "card-group-count"}, "Точки рядом · " + group.rows.length);
  const {content} = cardFrame("Выбери точку", label);
  const kindCounts = new Map();
  for (const row of group.rows) kindCounts.set(row.kind, (kindCounts.get(row.kind) || 0) + 1);
  const selection = kindCounts.has(group.kind) ? group.kind : "";
  if (group.rows.length >= 8 && kindCounts.size > 1) {
    const filters = node("div", {class: "cluster-filters", "aria-label": "Тип точек рядом"});
    for (const [kind, count] of [["", group.rows.length], ...kindCounts.entries()]) {
      const filter = node("button", {type: "button", "aria-pressed": kind === selection}, (kind ? kinds[kind][0] : "Все") + " " + count);
      filter.addEventListener("click", () => {
        group.kind = kind;
        renderDetail();
        detail.querySelector(".detail-content").scrollTop = 0;
        detail.querySelector(".cluster-filters [aria-pressed=true]")?.focus({preventScroll: true});
      });
      filters.append(filter);
    }
    content.append(filters);
  }
  const results = node("ul", {class: "cluster-choices", "aria-label": "Точки рядом"});
  const ordered = group.rows.filter(row => !selection || row.kind === selection)
    .sort(discovery === "cash" || discovery === "banks" ? compareCash : (a, b) => Number(progress.has(a.id)) - Number(progress.has(b.id)));
  for (const row of ordered) {
    const item = node("li");
    const button = pointButton(row, "cluster-option");
    button.addEventListener("click", () => selectRow(row, false, true));
    item.append(button);
    results.append(item);
  }
  content.append(results);
  if (view.size > 32) {
    const actions = node("div", {class: "actions card-actions"});
    const zoom = node("button", {type: "button"}, "Приблизить район");
    zoom.addEventListener("click", () => {
      closeCard();
      centerMap(group.x, group.y, view.size * .52);
    });
    actions.append(zoom);
    detail.append(actions);
  }
}

function renderDetail() {
  const dock = mobile.matches ? mobileDetail : detailDock;
  if (detail.parentNode !== dock) dock.append(detail);
  const active = detailOpen && (chosen || chosenGroup);
  const key = active ? chosen?.id || "group" : null;
  const sameCard = detailKey === key;
  const scroll = sameCard ? detail.querySelector(".detail-content")?.scrollTop || 0 : 0;
  const walkthroughOpen = sameCard && Boolean(detail.querySelector(".card-walkthrough[open]"));
  if (detailKey !== key) mobileDetail.dataset.expanded = "false";
  detailKey = key;
  detail.replaceChildren();
  detail.hidden = !active;
  if ((!mobile.matches || !active) && mobileDetail.open) mobileDetail.close();
  if (!active) return;

  if (chosen) renderPointCard(chosen, walkthroughOpen);
  else renderGroupCard(chosenGroup);
  if (mobile.matches) {
    attachSheetControl();
    if (!mobileDetail.open) mobileDetail.showModal();
    updateSheetControl();
  }
  detail.querySelector(".detail-content").scrollTop = scroll;
}

function attachSheetControl() {
  let actions = detail.querySelector(".card-actions");
  if (!actions) {
    actions = node("div", {class: "actions card-actions"});
    detail.append(actions);
  }
  const expand = node("button", {type: "button", class: "expand-card", "aria-controls": "mobileDetail"}, "Развернуть");
  expand.addEventListener("click", () => {
    mobileDetail.dataset.expanded = String(mobileDetail.dataset.expanded !== "true");
    updateSheetControl();
  });
  actions.append(expand);
}

function updateSheetControl() {
  const expand = detail.querySelector(".expand-card");
  const content = detail.querySelector(".detail-content");
  const expanded = mobileDetail.dataset.expanded === "true";
  expand.textContent = expanded ? "Свернуть" : "Развернуть";
  expand.setAttribute("aria-expanded", expanded);
  expand.hidden = !expanded && content.scrollHeight <= content.clientHeight + 1;
}

function closeCard(keepSelection = false) {
  detailOpen = false;
  chosenGroup = null;
  if (!keepSelection) chosen = null;
  renderDetail();
  renderList();
  requestMap();
}

function openGroup(group) {
  chosen = null;
  chosenGroup = {...group, rows: [...group.rows]};
  detailOpen = true;
  renderDetail();
  renderList();
}

function showView(mode) {
  atlasLayout.dataset.view = mode;
  for (const option of viewOptions) {
    option.setAttribute("aria-pressed", option.dataset.view === mode);
  }
  if (mode === "list") {
    mapContext = "filtered";
    if (chosen && !visible.some(row => row.id === chosen.id)) closeCard();
  }
  updateMapScope();
  if (mode === "map") requestMap();
}

function measureMapOffset() {
  if (!mobile.matches) return;
  const bottom = toolbar.getBoundingClientRect().bottom + window.scrollY;
  mapPanel.style.setProperty("--map-offset", Math.ceil(bottom) + "px");
  if (mobileDetail.open) updateSheetControl();
}

function arrangeMobileControls() {
  const filterTarget = document.getElementById(mobile.matches ? "filterDock" : "filterHome");
  const viewTarget = document.getElementById(mobile.matches ? "mobileViewDock" : "viewHome");
  filterTarget.append(filterFields);
  viewTarget.append(viewSwitch);
  if (!mobile.matches && filterDialog.open) filterDialog.close();
  measureMapOffset();
  renderDetail();
}

function hasPoint(row) {
  return !row.audit?.mappingUnverified && Number.isFinite(row.x) && Number.isFinite(row.y);
}

function selectRow(row, focusMap, keepGroup = false) {
  if (!keepGroup) chosenGroup = null;
  chosen = row;
  detailOpen = true;
  for (const button of list.querySelectorAll(".result-item[data-id]")) {
    button.setAttribute("aria-pressed", button.dataset.id === row.id);
  }
  renderDetail();
  if (focusMap && hasPoint(row) && !mobile.matches) centerOn(row);
  else requestMap();
}

function centerOn(row) {
  centerMap(row.x, row.y, Math.min(view.size, 280));
}

function cursorPosition(x, y) {
  const point = svg.createSVGPoint();
  point.x = x;
  point.y = y;
  return point.matrixTransform(svg.getScreenCTM().inverse());
}

function requestMap() {
  if (!scheduled) scheduled = requestAnimationFrame(renderMap);
}


function initDetailedBasemap() {
  const basemap = svg.querySelector(".basemap");
  const roads = basemap?.querySelector(".minor,.street,.rail,.main,.highway");
  if (!basemap || !roads) return;
  const buildingLayer = shape("g", {id: "atlas-building-layer", "aria-hidden": "true", "pointer-events": "none"});
  const labelLayer = shape("g", {id: "atlas-detail-labels", "aria-hidden": "true", "pointer-events": "none"});
  basemap.insertBefore(buildingLayer, roads);
  svg.insertBefore(labelLayer, markerLayer);

  fetch(new URL("./basemap-detail-20261221.json", document.baseURI))
    .then(response => {
      if (!response.ok) throw new Error("Detailed basemap unavailable");
      return response.json();
    })
    .then(({buildings, labels, routes, buildingCount}) => {
      if (![buildings, labels, routes].every(Array.isArray)) return;
      const tiles = buildings.map(([minX, minY, maxX, maxY, d, count]) => {
        const path = shape("path", {d, class: "atlas-building-tile", "data-building-count": count});
        path.style.display = "none";
        buildingLayer.append(path);
        return {minX, minY, maxX, maxY, path};
      });
      const candidates = [
        ...labels.map(([text, x, y, level]) => ({text, x, y, level, kind: level === 1 ? "town" : "landmark"})),
        ...routes.map(([text, x, y, level]) => ({text, x, y, level, kind: "route"}))
      ].sort((a, b) => a.level - b.level || Number(b.kind === "route") - Number(a.kind === "route"));
      detailedBasemap = {tiles, candidates, labelLayer};
      buildingLayer.dataset.buildingCount = buildingCount;
      requestMap();
    })
    // The existing vector map is fully usable if the extra detail layer fails to load.
    .catch(() => {});
}

function renderBasemapDetail(visual, groups, touch) {
  const level = view.size <= 325 ? 3 : view.size <= 550 ? 2 : view.size <= 780 ? 1 : 0;
  svg.dataset.detailBand = ["overview", "regional", "local", "street"][level];
  svg.style.setProperty("--atlas-map-unit", visual + "px");
  if (!detailedBasemap) return;

  const {tiles, candidates, labelLayer} = detailedBasemap;
  const right = view.x + view.width, bottom = view.y + view.height;
  for (const {minX, minY, maxX, maxY, path} of tiles) {
    const visibleTile = level === 3 && maxX >= view.x && minX <= right && maxY >= view.y && minY <= bottom;
    const display = visibleTile ? "" : "none";
    if (path.style.display !== display) path.style.display = display;
  }

  // Collision boxes are in screen pixels so the same rules work on touch and desktop.
  const screenX = x => (x - view.x) / visual;
  const screenY = y => (y - view.y) / visual;
  const extentX = view.width / visual, extentY = view.height / visual;
  const boxAt = (x, y, w, h) => ({l: x - w / 2, r: x + w / 2, t: y - h / 2, b: y + h / 2});
  const collides = (a, b) => a.l <= b.r && a.r >= b.l && a.t <= b.b && a.b >= b.t;
  // Protect the visible marker, not its larger invisible touch target.
  const used = groups.map(({x, y, rows}) => {
    const radius = rows.length > 1 ? Math.min(17, 10.5 + Math.sqrt(rows.length)) + 3 :
      rows[0].id === chosen?.id ? 13 : 10;
    return boxAt(screenX(x), screenY(y), 2 * radius, 2 * radius);
  });
  // Use the onscreen chrome rather than assuming fixed control sizes.
  const svgRect = svg.getBoundingClientRect();
  const originX = svgRect.left + Math.max(0, svgRect.width - extentX) / 2;
  const originY = svgRect.top + Math.max(0, svgRect.height - extentY) / 2;
  for (const overlay of mapPanel.querySelectorAll(".zoom,.north,.map-scope,.map-caption")) {
    const box = overlay.getBoundingClientRect();
    if (box.width && box.height) used.push({
      l: box.left - originX - 4, r: box.right - originX + 4,
      t: box.top - originY - 4, b: box.bottom - originY + 4
    });
  }
  for (const label of svg.querySelectorAll(".region-name,.poi-name,.water-name")) {
    const font = (parseFloat(label.style.fontSize) || parseFloat(getComputedStyle(label).fontSize)) / visual;
    const w = label.textContent.length * font * .7 + 7;
    used.push(boxAt(screenX(Number(label.getAttribute("x"))), screenY(Number(label.getAttribute("y"))) - font / 3, w, font + 5));
  }

  const next = document.createDocumentFragment();
  let placed = 0;
  for (const {text, x, y, level: needed, kind} of candidates) {
    if (needed > level || x < view.x || x > right || y < view.y || y > bottom) continue;
    const sx = screenX(x), sy = screenY(y);
    const route = kind === "route";
    const town = kind === "town";
    const size = town ? 11 : 10;
    const width = Math.max(route ? 28 : 0, text.length * size * .63 + (route ? 10 : 9));
    const height = route ? 19 : size + 8;
    // Prefer attached labels. Displace only when needed and tether any shifted route shield.
    const side = Math.min(52, width / 2 + 11);
    const offsets = [
      ...(route || town ? [[0, 0]] : [[0, -13], [0, 13]]),
      [0, -26], [0, 26], [side, 0], [-side, 0],
      [side, -22], [-side, -22], [side, 22], [-side, 22],
      [0, -38], [0, 38], [side, -36], [-side, -36], [side, 36], [-side, 36]
    ];
    const placement = offsets.map(([dx, dy]) => ({dx, dy, box: boxAt(sx + dx, sy + dy, width, height)})).find(({box}) =>
      box.l > 5 && box.t > 5 && box.r < extentX - 5 && box.b < extentY - 5 &&
      !used.some(other => collides(box, other))
    );
    if (!placement) continue;
    used.push(placement.box);
    const g = shape("g", {
      class: route ? "atlas-route-shield" : "atlas-base-label atlas-base-" + kind,
      transform: "translate(" + x + " " + y + ") scale(" + visual + ")"
    });
    const {dx, dy} = placement;
    if (Math.hypot(dx, dy) >= 20) {
      // Clip the line to the destination box, including horizontal and vertical tethers.
      const fraction = Math.max(0, 1 - Math.min(dx ? width / 2 / Math.abs(dx) : Infinity, dy ? height / 2 / Math.abs(dy) : Infinity));
      g.append(shape("line", {class: "atlas-base-leader", x1: 0, y1: 0, x2: dx * fraction, y2: dy * fraction}));
    }
    if (route) {
      g.append(shape("rect", {x: dx - width / 2 + 1, y: dy - 8.5, width: width - 2, height: 17, rx: 4}));
    } else if (!town) g.append(shape("circle", {r: 1.8}));
    const title = shape("text", {x: dx, y: dy, "text-anchor": "middle", "dominant-baseline": "central", "font-size": size});
    title.textContent = text;
    g.append(title);
    next.append(g);
    if (++placed >= (touch ? 22 : 48)) break;
  }
  labelLayer.replaceChildren(next);
}

function renderMap() {
  scheduled = 0;
  if (!mapPanel.clientWidth || !mapPanel.clientHeight) return;
  const fragment = document.createDocumentFragment();
  const actualWidth = Math.max(250, Math.min(mapPanel.clientWidth, mapPanel.clientHeight));
  const visual = Math.max(view.width / mapPanel.clientWidth, view.height / mapPanel.clientHeight);
  for (const label of svg.querySelectorAll(".region-name,.poi-name,.water-name")) {
    const regionName = label.classList.contains("region-name");
    const font = regionName ? (actualWidth < 430 ? 10 : 14) : (actualWidth < 430 ? 7.5 : 10);
    label.style.fontSize = font * visual + "px";
    if (!label.classList.contains("water-name")) label.style.strokeWidth = 2.6 * visual + "px";
  }
  const touch = coarse.matches || mobile.matches;
  const step = Math.max(1.7, visual * (touch ? 38 : 28));
  const candidates = mapRows().filter(row => hasPoint(row) &&
    row.x >= view.x - step && row.x <= view.x + view.width + step &&
    row.y >= view.y - step && row.y <= view.y + view.height + step
  );
  const selectedPin = candidates.find(row => row.id === chosen?.id);
  const groups = groupAtlasPoints(selectedPin ? candidates.filter(row => row !== selectedPin) : candidates, step);
  if (selectedPin) groups.push({rows: [selectedPin], x: selectedPin.x, y: selectedPin.y});
  renderBasemapDetail(visual, groups, touch);
  for (const group of groups) {
    const {rows, x, y} = group;
    const row = rows[0];
    const isCluster = rows.length > 1;
    const selected = rows.some(item => item.id === chosen?.id);
    const mixed = isCluster && rows.some(item => item.kind !== row.kind);
    const complete = rows.every(item => progress.has(item.id));
    const money = (discovery === "cash" || discovery === "banks") && !isCluster ? discoveries.cash[row.id] : null;
    const car = discovery === "cars" && !isCluster ? discoveries.cars[row.id] : null;
    const label = isCluster ? "Выбрать точку · " + rows.length : (car?.variant || row.name) + (money ? " · " + cashAmount(money) : "") + (row.status === "disputed" ? " · Спорный" : "") + (complete ? " · Найдено" : "");
    const marker = shape("g", {
      class: ["marker", mixed ? "kind-mixed" : "kind-" + row.kind, isCluster ? "cluster" : "", selected ? "chosen" : "", complete ? "watched" : ""].filter(Boolean).join(" "),
      transform: "translate(" + x + " " + y + ") scale(" + visual + ")", "aria-label": label,
      "data-point-id": isCluster ? "" : row.id, role: "button", tabindex: "0"
    });
    const title = shape("title");
    title.textContent = label;
    marker.append(title, shape("circle", {r: touch ? 19 : 14, fill: "transparent"}), shape("circle", {r: isCluster ? Math.min(17, 10.5 + Math.sqrt(rows.length)) : selected ? 9 : 7, class:"marker-ring"}));
    if (isCluster) {
      const count = shape("text", {class:"marker-count"});
      count.textContent = rows.length;
      marker.append(count);
    } else if (complete) {
      marker.append(shape("path", {d: "M-3.3 0-1 2.4 3.8-3.2", class: "marker-check"}));
    } else marker.append(shape("circle", {r: selected ? 3.3 : 2.45, class:"marker-core"}));
    if (Number.isFinite(money?.max)) {
      const amount = shape("text", {class: "cash-pin", y: -11});
      const short = money.max >= 1000 ? (Math.round(money.max / 100) / 10).toLocaleString("ru-RU") + "k" : money.max;
      amount.textContent = "$" + short;
      marker.append(amount);
    }
    const activate = () => isCluster ? openGroup(group) : selectRow(row, false);
    marker.addEventListener("click", activate);
    marker.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); activate(); }
    });
    fragment.append(marker);
  }
  markerLayer.replaceChildren(fragment);
}

list.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (button?.dataset.id) selectRow(pointIndex.get(button.dataset.id), true);
  if (button?.dataset.more) {
    const keep = list.scrollTop;
    listLimit += 90;
    renderList();
    list.scrollTop = keep;
  }
});
search.addEventListener("input", () => {
  if (mobile.matches && search.value.trim().length >= 2) showView("list");
  filterResults();
});
search.addEventListener("keydown", event => {
  if (event.key === "Enter" && mobile.matches) {
    showView("list");
    search.blur();
  }
});
region.addEventListener("change", () => {
  filterResults();
  const onMap = visible.filter(hasPoint);
  if (!region.value) resetMap();
  else if (onMap.length) {
    const xs = onMap.map(row => row.x);
    const ys = onMap.map(row => row.y);
    const loX = Math.min(...xs), hiX = Math.max(...xs), loY = Math.min(...ys), hiY = Math.max(...ys);
    fitMap({minX: loX, maxX: hiX, minY: loY, maxY: hiY});
  }
});
verification.addEventListener("change", filterResults);
rewardFilter.addEventListener("change", filterResults);
unseen.addEventListener("change", filterResults);
for (const input of [minimumCash, cashMethod, eggOutcome, hasCarPhoto, ownCarOnly, secretObject, bankType, collectionType]) {
  input.addEventListener("change", filterResults);
}
discoveryModes.addEventListener("click", event => {
  const button = event.target.closest("[data-discovery]");
  if (button) setDiscovery(button.dataset.discovery);
});
topShortcut.addEventListener("click", () => {
  const opening = discovery !== "top";
  setDiscovery(opening ? "top" : "");
  if (opening) showView("list");
});
filterToggle.addEventListener("click", () => filterDialog.showModal());
document.getElementById("closeFilters").addEventListener("click", () => filterDialog.close());
document.getElementById("applyFilters").addEventListener("click", () => {
  filterDialog.close();
  if (discovery) showView("list");
});
filterMapAction.addEventListener("click", () => {
  filterDialog.close();
  showView("map");
});
document.getElementById("resetFilters").addEventListener("click", () => {
  region.value = "";
  verification.value = "";
  rewardFilter.checked = false;
  unseen.checked = false;
  minimumCash.value = "0";
  cashMethod.value = "";
  eggOutcome.value = "";
  hasCarPhoto.checked = false;
  ownCarOnly.checked = false;
  secretObject.value = "";
  bankType.value = "";
  collectionType.value = "";
  setDiscovery("");
  resetMap();
});
filterDialog.addEventListener("click", event => {
  if (event.target === filterDialog) filterDialog.close();
});
document.getElementById("zoomIn").addEventListener("click", () => zoomAt(.69));
document.getElementById("zoomOut").addEventListener("click", () => zoomAt(1.45));
document.getElementById("resetMap").addEventListener("click", resetMap);
for (const option of viewOptions) {
  option.addEventListener("click", () => showView(option.dataset.view));
}
mobileDetail.addEventListener("cancel", event => {
  event.preventDefault();
  closeCard();
});
mobileDetail.addEventListener("click", event => {
  if (event.target === mobileDetail) closeCard();
});
mobile.addEventListener("change", arrangeMobileControls);

svg.addEventListener("wheel", event => {
  if (event.deltaY === 0) return;
  event.preventDefault();
  const point = cursorPosition(event.clientX, event.clientY);
  zoomAt(event.deltaY > 0 ? 1.24 : .81, point.x, point.y);
}, {passive: false});

installAtlasGestures({svg, view, setMap, cursorPosition, zoomAt});
new ResizeObserver(resizeMap).observe(mapPanel);
const toolbarObserver = new ResizeObserver(measureMapOffset);
toolbarObserver.observe(masthead);
toolbarObserver.observe(toolbar);
arrangeMobileControls();
initDetailedBasemap();
resizeMap();
const requestedCollection = new URLSearchParams(location.search).get("collection");
if (new URLSearchParams(location.search).get("top") === "1") {
  setDiscovery("top");
  showView("list");
} else if (requestedCollection === "all" || Object.hasOwn(discoveries.collections, requestedCollection)) {
  collectionType.value = requestedCollection === "all" ? "" : requestedCollection;
  setDiscovery("collections");
} else filterResults();
