import { brandOrder, brands, type BrandId, isBrand } from "@/data/brands";

export type WeaponId = "sabre" | "epee" | "foil";
export type CategoryId = "clothing" | "mask" | "electric" | "glove" | "shoe";
export type { BrandId };
export { isBrand };

export type Product = {
  id: string;
  name: string;
  short: string;
  line: BrandId;
  weapons: WeaponId[];
  category: CategoryId;
  price: number;
  image: string;
  blurb: string;
  story: string;
  hand: boolean;
  sizeLabel: string;
  sizes: string[];
  fit: string;
  specs: { k: string; v: string }[];
  stock: string;
};

export const weaponOrder: WeaponId[] = ["sabre", "epee", "foil"];

export const weapons: Record<
  WeaponId,
  {
    id: WeaponId;
    name: string;
    en: string;
    index: string;
    blurb: string;
    facts: [string, string, string];
    image: string;
  }
> = {
  sabre: {
    id: "sabre",
    name: "Сабля",
    en: "Sabre",
    index: "01",
    blurb:
      "Удар и укол выше пояса. В комплект входят ламе с рукавами, маска с широким воротником и перчатка с длинной манжетой.",
    facts: ["Удар и укол", "Выше пояса", "Рукава"],
    image: "/gear/sabre.jpg",
  },
  epee: {
    id: "epee",
    name: "Шпага",
    en: "Épée",
    index: "02",
    blurb:
      "Только укол, но в любую часть тела. Электрокуртки нет: шпажный провод на три штыря и маска с глухим тканевым воротником.",
    facts: ["Только укол", "Всё тело", "Без ламе"],
    image: "/gear/epee.jpg",
  },
  foil: {
    id: "foil",
    name: "Рапира",
    en: "Foil",
    index: "03",
    blurb:
      "Укол торцом в туловище. Ламе без рукавов, маска с металлическим воротником, провод на два штыря.",
    facts: ["Укол торцом", "Туловище", "Без рукавов"],
    image: "/gear/foil.jpg",
  },
};

export const categories: { id: CategoryId; name: string }[] = [
  { id: "clothing", name: "Одежда" },
  { id: "mask", name: "Маска" },
  { id: "electric", name: "Электроды" },
  { id: "glove", name: "Перчатки" },
  { id: "shoe", name: "Обувь" },
];

const ALL: WeaponId[] = ["sabre", "epee", "foil"];
const EU = ["44", "46", "48", "50", "52", "54", "56"];
const MASK = ["S", "M", "L", "XL"];
const GLOVE = ["7", "7.5", "8", "8.5", "9", "9.5", "10"];
const SABRE_GLOVE = ["S", "M", "L", "XL"];
const SHOE = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

const fitJacket =
  "Европейский размер по груди поверх нагрудника: 44 ≈ 88 см, дальше шаг 4 см. Повседневный размер часто мал — под курткой ещё пластина.";
const fitKnickers =
  "Размер по талии. 44 — около 76 см. Бриджи заканчиваются под коленом и не должны собираться гармошкой.";
const fitPlastron =
  "Тот же ряд, что у куртки. Правая — если оружие в правой руке: пластина закрывает правый бок и подмышку.";
const fitMask =
  "Обхват головы над бровями: S 51–53, M 54–56, L 57–59, XL 60–63 см. Маска сидит на подбородке, сетка не упирается в нос.";
const fitLame =
  "Размер близкий к куртке, но ламе сидит ближе к телу. Большая складка под курткой — берите на размер меньше.";
const fitGlove =
  "Номер — обхват ладони без большого пальца, в сантиметрах. Правая рука, если оружие в правой.";
const fitSabreGlove =
  "S ≈ 7–7.5, M ≈ 8–8.5, L ≈ 9–9.5, XL ≈ 10. Манжета должна заходить на рукав куртки, а не заканчиваться на запястье.";
const fitShoe =
  "Европейский размер. Колодка узкая: при широкой стопе берите на половину больше. Подошва тонкая специально.";
const fitCord = "2 м хватает почти всем на обычной дорожке. 3 м — если катушка стоит далеко или рост высокий.";

function specs(pairs: Array<[string, string]>) {
  return pairs.map(([k, v]) => ({ k, v }));
}

const products: Product[] = [
  {
    id: "jacket-startex",
    name: "Куртка Startex 800N",
    short: "Куртка Startex",
    line: "allstar",
    weapons: ALL,
    category: "clothing",
    price: 42800,
    image: "/gear/jacket.jpg",
    blurb: "Турнирная линейка Allstar. Молния не по центру груди.",
    story:
      "Startex — плотная куртка Allstar на 800N. Под неё нужен нагрудник: бок вооружённой руки одна куртка не закрывает. Клеймо на конкретной партии смотрите при получении.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Плотность", "800N"],
      ["Линейка", "Startex"],
      ["Застёжка", "смещённая молния"],
      ["Марка", "Allstar, Ройтлинген"],
    ]),
  },
  {
    id: "knickers-olympia",
    name: "Бриджи Olympia 800N",
    short: "Бриджи Olympia",
    line: "uhlmann",
    weapons: ALL,
    category: "clothing",
    price: 24800,
    image: "/gear/knickers.jpg",
    blurb: "Пара к турнирной куртке Uhlmann. Край под коленом.",
    story:
      "Olympia шьют в ту же плотность, что куртку этой линейки. Резинка держит край, чтобы ткань не задиралась в выпаде. Размер — по талии, не по джинсам.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitKnickers,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Плотность", "800N"],
      ["Линейка", "Olympia"],
      ["Длина", "ниже колена"],
      ["Марка", "Uhlmann"],
    ]),
  },
  {
    id: "jacket-apex",
    name: "Куртка Apex",
    short: "Куртка Apex",
    line: "leon-paul",
    weapons: ALL,
    category: "clothing",
    price: 46500,
    image: "/gear/jacket.jpg",
    blurb: "Лондонский стретч. В флеше не стоит коробом.",
    story:
      "Apex — основная защитная куртка Leon Paul. Ткань тянется, молния смещена. Нагрудник под неё обязателен так же, как под хлопок.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Ткань", "стретч"],
      ["Линейка", "Apex"],
      ["Застёжка", "смещённая молния"],
      ["Марка", "Leon Paul, Лондон"],
    ]),
  },
  {
    id: "plastron-pbt",
    name: "Нагрудник PBT",
    short: "Нагрудник PBT",
    line: "pbt",
    weapons: ALL,
    category: "clothing",
    price: 8900,
    image: "/gear/plastron.jpg",
    blurb: "Пластина под любую куртку. Сторона — по руке с оружием.",
    story:
      "Нагрудник PBT закрывает бок и подмышку вооружённой руки. Правый — если оружие в правой. Без него куртка, даже 800N, регламент не закрывает.",
    hand: true,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitPlastron,
    stock: "Под заказ · 10–16 дней",
    specs: specs([
      ["Крой", "под куртку"],
      ["Сторона", "правая или левая"],
      ["Марка", "PBT, Будапешт"],
    ]),
  },
  {
    id: "jacket-stm",
    name: "Куртка StM 350N",
    short: "Куртка StM",
    line: "stm",
    weapons: ALL,
    category: "clothing",
    price: 7400,
    image: "/gear/jacket.jpg",
    blurb: "Клубная. Клинки StM в каталог не входят.",
    story:
      "Белая куртка швейного цеха StM, плотность 350N. Молния не по центру груди. Клинки и проклейку эта витрина не продаёт.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 8–14 дней",
    specs: specs([
      ["Плотность", "350N"],
      ["Застёжка", "смещённая молния"],
      ["Марка", "StM"],
      ["Куда", "клуб"],
    ]),
  },
  {
    id: "mask-allstar-foil",
    name: "Маска Allstar рапирная",
    short: "Маска Allstar",
    line: "allstar",
    weapons: ["foil"],
    category: "mask",
    price: 31200,
    image: "/gear/mask-foil.jpg",
    blurb: "Металлический воротник. Сетка 1600N.",
    story:
      "Рапирная маска Allstar: воротник проводит ток и замыкается с ламе. На шпагу этот крой не берут — там воротник должен быть глухим.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "рапира"],
      ["Воротник", "металлический"],
      ["Сетка", "1600N"],
      ["Марка", "Allstar"],
    ]),
  },
  {
    id: "mask-uhlmann-epee",
    name: "Маска Uhlmann шпажная",
    short: "Маска Uhlmann",
    line: "uhlmann",
    weapons: ["epee"],
    category: "mask",
    price: 28900,
    image: "/gear/mask-epee.jpg",
    blurb: "Глухой тканевый воротник, без тока.",
    story:
      "Шпажная маска Uhlmann. Воротник из ткани и не должен проводить: на шпаге шея в зачёте, но не через электроцепь. Ремень садится на затылок, сетка не упирается в нос.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "шпага"],
      ["Воротник", "ткань, не проводит"],
      ["Марка", "Uhlmann"],
    ]),
  },
  {
    id: "mask-lp-sabre",
    name: "Маска Leon Paul сабельная",
    short: "Маска LP",
    line: "leon-paul",
    weapons: ["sabre"],
    category: "mask",
    price: 33400,
    image: "/gear/mask-sabre.jpg",
    blurb: "Широкий токопроводящий ворот.",
    story:
      "Сабельная маска Leon Paul. Ворот из проводящей ткани: на сабле шея в зоне и удара, и укола. Рапирный узкий металлический воротник её не заменяет.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Воротник", "ламе, широкий"],
      ["Марка", "Leon Paul"],
    ]),
  },
  {
    id: "mask-prieur-epee",
    name: "Маска Prieur шпажная",
    short: "Маска Prieur",
    line: "prieur",
    weapons: ["epee"],
    category: "mask",
    price: 17600,
    image: "/gear/mask-epee.jpg",
    blurb: "Французский глухой воротник.",
    story:
      "Prieur кроит шпажную маску с тканевым воротником, который сидит плотно и не проводит ток. На рапиру и саблю эта модель не ставится.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "шпага"],
      ["Воротник", "ткань, не проводит"],
      ["Марка", "Prieur, Франция"],
    ]),
  },
  {
    id: "mask-fwf-foil",
    name: "Маска FWF рапирная",
    short: "Маска FWF",
    line: "fwf",
    weapons: ["foil"],
    category: "mask",
    price: 19800,
    image: "/gear/mask-foil.jpg",
    blurb: "Металлический воротник под ламе FWF.",
    story:
      "Рапирная маска FWF. Воротник металлический и встречается с электрокурткой. Шпажный тканевый воротник сюда не подходит — цепь не замкнётся.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "рапира"],
      ["Воротник", "металлический"],
      ["Марка", "FWF"],
    ]),
  },
  {
    id: "lame-allstar-foil",
    name: "Ламе Allstar рапирное",
    short: "Ламе Allstar",
    line: "allstar",
    weapons: ["foil"],
    category: "electric",
    price: 16400,
    image: "/gear/lame-foil.jpg",
    blurb: "Без рукавов. В зачёте только туловище.",
    story:
      "Рапирное ламе Allstar надевается поверх куртки и не закрывает руки: они вне зачёта. Большая складка под курткой — размер велик. Провод к маске в комплект не входит.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "рапира"],
      ["Крой", "без рукавов"],
      ["Марка", "Allstar"],
    ]),
  },
  {
    id: "lame-uhlmann-sabre",
    name: "Ламе Uhlmann сабельное",
    short: "Ламе Uhlmann",
    line: "uhlmann",
    weapons: ["sabre"],
    category: "electric",
    price: 21400,
    image: "/gear/lame-sabre.jpg",
    blurb: "С рукавами. Удар в предплечье должен замкнуться.",
    story:
      "Сабельная электрокуртка Uhlmann закрывает руки. Это не защитная ткань: под ней остаются белая куртка и нагрудник.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Крой", "с рукавами"],
      ["Марка", "Uhlmann"],
    ]),
  },
  {
    id: "lame-lp-foil",
    name: "Ламе Leon Paul рапирное",
    short: "Ламе LP",
    line: "leon-paul",
    weapons: ["foil"],
    category: "electric",
    price: 18900,
    image: "/gear/lame-foil.jpg",
    blurb: "Без рукавов, крой ближе к телу.",
    story:
      "Рапирное ламе Leon Paul сидит поверх куртки Apex без лишней складки на животе. Рукава не нужны: поражаемая поверхность — туловище.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "рапира"],
      ["Крой", "без рукавов"],
      ["Марка", "Leon Paul"],
    ]),
  },
  {
    id: "lame-fwf-sabre",
    name: "Ламе FWF сабельное",
    short: "Ламе FWF",
    line: "fwf",
    weapons: ["sabre"],
    category: "electric",
    price: 17200,
    image: "/gear/lame-sabre.jpg",
    blurb: "С рукавами. Основная электрокуртка FWF.",
    story:
      "FWF кроит сабельное ламе с рукавами до манжеты перчатки. Зазор между рукавом и перчаткой на сабле уже не в зачёте не остаётся — он в зоне.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Крой", "с рукавами"],
      ["Марка", "FWF"],
    ]),
  },
  {
    id: "cord-pbt-epee",
    name: "Провод PBT шпажный",
    short: "Провод PBT",
    line: "pbt",
    weapons: ["epee"],
    category: "electric",
    price: 3200,
    image: "/gear/cord.jpg",
    blurb: "Три штыря со стороны оружия. Электрокуртки у шпаги нет.",
    story:
      "Личный провод PBT на шпагу: у оружия три штыря, у катушки — свои. Ламе шпаге не нужно, зачёт идёт по всему телу. Длина 2 м на обычную дорожку.",
    hand: false,
    sizeLabel: "Длина",
    sizes: ["2 м"],
    fit: fitCord,
    stock: "Под заказ · 8–14 дней",
    specs: specs([
      ["Оружие", "шпага"],
      ["Штыри", "3 со стороны оружия"],
      ["Длина", "2 м"],
      ["Марка", "PBT"],
    ]),
  },
  {
    id: "glove-gripstar",
    name: "Перчатка Gripstar",
    short: "Gripstar",
    line: "allstar",
    weapons: ["foil", "epee"],
    category: "glove",
    price: 5400,
    image: "/gear/glove.jpg",
    blurb: "Короткая. Ладонь держит рукоять.",
    story:
      "Allstar Gripstar — короткая перчатка на рапиру и шпагу. Номер равен обхвату ладони без большого пальца. Правая, если оружие в правой руке. На саблю манжета коротка.",
    hand: true,
    sizeLabel: "Ладонь, см",
    sizes: GLOVE,
    fit: fitGlove,
    stock: "Под заказ · 10–16 дней",
    specs: specs([
      ["Оружие", "рапира и шпага"],
      ["Манжета", "короткая"],
      ["Линейка", "Gripstar"],
      ["Марка", "Allstar"],
    ]),
  },
  {
    id: "glove-uhlmann-sabre",
    name: "Перчатка Uhlmann сабельная",
    short: "Перчатка Uhlmann",
    line: "uhlmann",
    weapons: ["sabre"],
    category: "glove",
    price: 6900,
    image: "/gear/glove-sabre.jpg",
    blurb: "Длинная манжета на рукав куртки.",
    story:
      "Сабельная перчатка Uhlmann. Манжета перекрывает рукав, а не заканчивается на запястье. Токопроводящий вариант — отдельная модель, здесь манжета защитная.",
    hand: true,
    sizeLabel: "Манжета",
    sizes: SABRE_GLOVE,
    fit: fitSabreGlove,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Манжета", "длинная"],
      ["Марка", "Uhlmann"],
    ]),
  },
  {
    id: "glove-lp",
    name: "Перчатка Leon Paul",
    short: "Перчатка LP",
    line: "leon-paul",
    weapons: ["foil", "epee"],
    category: "glove",
    price: 7200,
    image: "/gear/glove.jpg",
    blurb: "Короткая, на рапиру и шпагу.",
    story:
      "Короткая перчатка Leon Paul. Ладонь не скользит по рукояти. Для сабли берите модель с длинной манжетой — эта запястье не закрывает.",
    hand: true,
    sizeLabel: "Ладонь, см",
    sizes: GLOVE,
    fit: fitGlove,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "рапира и шпага"],
      ["Манжета", "короткая"],
      ["Марка", "Leon Paul"],
    ]),
  },
  {
    id: "glove-pbt",
    name: "Перчатка PBT",
    short: "Перчатка PBT",
    line: "pbt",
    weapons: ["foil", "epee"],
    category: "glove",
    price: 4100,
    image: "/gear/glove.jpg",
    blurb: "Короткая клубная. Та же на шпагу и рапиру.",
    story:
      "Клубная перчатка PBT без сабельной манжеты. Номер — обхват ладони. Правая рука, если оружие в правой.",
    hand: true,
    sizeLabel: "Ладонь, см",
    sizes: GLOVE,
    fit: fitGlove,
    stock: "Под заказ · 8–14 дней",
    specs: specs([
      ["Оружие", "рапира и шпага"],
      ["Манжета", "короткая"],
      ["Марка", "PBT"],
    ]),
  },
  {
    id: "glove-bg-sabre",
    name: "Перчатка Blue Gauntlet",
    short: "Перчатка BG",
    line: "bg",
    weapons: ["sabre"],
    category: "glove",
    price: 5800,
    image: "/gear/glove-sabre.jpg",
    blurb: "Длинная манжета. Запястье в зоне сабли.",
    story:
      "Сабельная перчатка Blue Gauntlet. Манжета заходит на рукав куртки. Короткая рапирная модель здесь оставляет открытым место, куда приходит удар.",
    hand: true,
    sizeLabel: "Манжета",
    sizes: SABRE_GLOVE,
    fit: fitSabreGlove,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Манжета", "длинная"],
      ["Марка", "Blue Gauntlet"],
    ]),
  },
  {
    id: "shoes-azza",
    name: "Туфли Azza",
    short: "Туфли Azza",
    line: "allstar",
    weapons: ALL,
    category: "shoe",
    price: 18600,
    image: "/gear/shoes.jpg",
    blurb: "Собственная пара Allstar. Подошва почти без каблука.",
    story:
      "Azza — зальные туфли Allstar. Подошва тонкая, чтобы чувствовать металлическую дорожку, носок усилен. Оружие на колодку не влияет. При широкой стопе берите на половину больше.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Линейка", "Azza"],
      ["Подошва", "тонкая, немаркая"],
      ["Профиль", "низкий"],
      ["Марка", "Allstar"],
    ]),
  },
  {
    id: "shoes-lp",
    name: "Туфли Leon Paul",
    short: "Туфли LP",
    line: "leon-paul",
    weapons: ALL,
    category: "shoe",
    price: 17400,
    image: "/gear/shoes.jpg",
    blurb: "Узкая колодка, жёсткая пятка.",
    story:
      "Зальные туфли Leon Paul. Пятка меньше гуляет в серии флешей, подошва не маркая. Колодка узкая — широкой стопе нужен запас.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Подошва", "тонкая"],
      ["Колодка", "узкая"],
      ["Пятка", "жёсткий стакан"],
      ["Марка", "Leon Paul"],
    ]),
  },
  {
    id: "shoes-pbt",
    name: "Туфли PBT",
    short: "Туфли PBT",
    line: "pbt",
    weapons: ALL,
    category: "shoe",
    price: 9800,
    image: "/gear/shoes.jpg",
    blurb: "Клубная пара. Тонкая подошва на три вида.",
    story:
      "Туфли PBT под металлическую дорожку. Профиль низкий, верх из микрофибры. Одна модель на саблю, шпагу и рапиру.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 8–14 дней",
    specs: specs([
      ["Подошва", "резина, немаркая"],
      ["Профиль", "низкий"],
      ["Марка", "PBT"],
    ]),
  },
  {
    id: "shoes-absolute",
    name: "Туфли Absolute",
    short: "Туфли Absolute",
    line: "absolute",
    weapons: ALL,
    category: "shoe",
    price: 11200,
    image: "/gear/shoes.jpg",
    blurb: "Клубные, низкий профиль.",
    story:
      "Зальные туфли Absolute Fencing Gear. Подошва тонкая и не оставляет след на дорожке. Размер европейский, колодка уже повседневных кроссовок.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 14–21 день",
    specs: specs([
      ["Подошва", "тонкая, немаркая"],
      ["Профиль", "низкий"],
      ["Марка", "Absolute, США"],
    ]),
  },
  {
    id: "shoes-bg",
    name: "Туфли Blue Gauntlet",
    short: "Туфли BG",
    line: "bg",
    weapons: ALL,
    category: "shoe",
    price: 10500,
    image: "/gear/shoes.jpg",
    blurb: "Тонкая подошва, общая на три оружия.",
    story:
      "Туфли Blue Gauntlet для зала. Носок усилен, пятка держит флеш. При широкой стопе берите половину размера вверх.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 14–21 день",
    specs: specs([
      ["Подошва", "резина, тонкая"],
      ["Носок", "усилен"],
      ["Марка", "Blue Gauntlet"],
    ]),
  },
];

const kitIds: Record<WeaponId, string[]> = {
  sabre: ["jacket-apex", "mask-lp-sabre", "lame-uhlmann-sabre", "glove-uhlmann-sabre", "shoes-azza"],
  epee: ["jacket-startex", "mask-uhlmann-epee", "cord-pbt-epee", "glove-gripstar", "shoes-pbt"],
  foil: ["jacket-stm", "mask-allstar-foil", "lame-allstar-foil", "glove-pbt", "shoes-lp"],
};

export function isWeapon(value: unknown): value is WeaponId {
  return value === "sabre" || value === "epee" || value === "foil";
}

export function isCategory(value: unknown): value is CategoryId {
  return (
    value === "clothing" ||
    value === "mask" ||
    value === "electric" ||
    value === "glove" ||
    value === "shoe"
  );
}

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function productsFor(weapon: WeaponId, category: CategoryId) {
  return products.filter(
    (product) => product.category === category && product.weapons.includes(weapon),
  );
}

export type CatalogQuery = {
  cat: CategoryId | "all";
  weapon: WeaponId | "all";
  brand: BrandId | "all";
};

export function catalogProducts(query: CatalogQuery) {
  return products.filter((product) => {
    if (query.cat !== "all" && product.category !== query.cat) return false;
    if (query.weapon !== "all" && !product.weapons.includes(query.weapon)) return false;
    if (query.brand !== "all" && product.line !== query.brand) return false;
    return true;
  });
}

export function brandsFor(query: Omit<CatalogQuery, "brand">) {
  const present = new Set(catalogProducts({ ...query, brand: "all" }).map((product) => product.line));
  return brandOrder.filter((id) => present.has(id));
}

export function priceFrom(brand: BrandId) {
  const prices = products.filter((product) => product.line === brand).map((product) => product.price);
  return prices.length > 0 ? Math.min(...prices) : 0;
}

export function brandName(id: BrandId) {
  return brands[id].name;
}

export function kitFor(weapon: WeaponId) {
  return kitIds[weapon]
    .map((id) => getProduct(id))
    .filter((product): product is Product => product !== undefined);
}

export function categoryName(id: CategoryId) {
  return categories.find((category) => category.id === id)?.name ?? id;
}

export function categoryNote(category: CategoryId, weapon: WeaponId) {
  if (category === "clothing") {
    return "Куртка, бриджи или нагрудник. 350N — клубная StM, 800N — турнирные линейки Allstar Startex, Uhlmann Olympia и Leon Paul Apex. Нагрудник обязателен под любую куртку.";
  }
  if (category === "mask" && weapon === "sabre") {
    return "Сабельная маска с широким ламе-воротником: шея в зоне, и удар, и укол.";
  }
  if (category === "mask" && weapon === "epee") {
    return "Шпажная маска с глухим тканевым воротником. Токопроводящей ткани здесь быть не должно.";
  }
  if (category === "mask") {
    return "Рапирная маска с металлическим воротником: он замыкает цепь вместе с электрокурткой.";
  }
  if (category === "electric" && weapon === "epee") {
    return "У шпаги нет электрокуртки — зачёт по всему телу. На этой полке только провода: три штыря со стороны оружия.";
  }
  if (category === "electric" && weapon === "sabre") {
    return "Электрокуртка с рукавами, личный провод на два штыря и масочный провод. Перчатка с током лежит на соседней полке.";
  }
  if (category === "electric") {
    return "Электрокуртка без рукавов, личный провод на два штыря и масочный провод. Поражаемая поверхность — туловище.";
  }
  if (category === "glove" && weapon === "sabre") {
    return "Длинная манжета закрывает запястье. Есть модель, где манжета ещё и проводит ток.";
  }
  if (category === "glove" && weapon === "epee") {
    return "Короткая перчатка, как у рапиры. Сабельная манжета здесь не нужна.";
  }
  if (category === "glove") {
    return "Короткая перчатка. Та же модель подходит шпаге.";
  }
  return "Обувь общая для трёх видов. Тонкая подошва, чтобы чувствовать металлическую дорожку.";
}

export function formatPrice(value: number) {
  const body = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return `${body}\u00a0₽`;
}

export function countLabel(count: number) {
  const n10 = count % 10;
  const n100 = count % 100;
  const word =
    n10 === 1 && n100 !== 11
      ? "позиция"
      : n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)
        ? "позиции"
        : "позиций";
  return `${count} ${word}`;
}
