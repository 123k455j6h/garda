import { brands, type BrandId, isBrand } from "@/data/brands";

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
    id: "jacket-350",
    name: "Куртка клубная 350N",
    short: "Куртка",
    line: "HUAYANG",
    weapons: ALL,
    category: "clothing",
    price: 6200,
    image: "/gear/jacket.jpg",
    blurb: "Клубная плотность, молния смещена от центра.",
    story:
      "Базовая куртка цеха HUAYANG. Молния не по центру груди, чтобы реже попадать под укол. Под неё всё равно нужен нагрудник: одна куртка бок вооружённой руки не закрывает.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Плотность", "350N, заявка фабрики"],
      ["Ткань", "хлопок и полиэстер"],
      ["Застёжка", "смещённая молния"],
      ["Цех", "HUAYANG, Уси"],
      ["Куда", "клуб и тренировки"],
    ]),
  },
  {
    id: "jacket-800",
    name: "Куртка турнирная 800N",
    short: "Куртка 800N",
    line: "JINLU",
    weapons: ALL,
    category: "clothing",
    price: 18400,
    image: "/gear/jacket.jpg",
    blurb: "Турнирный класс 800N. Марки FIE на партии нет.",
    story:
      "Плотная куртка JINLU под региональные старты. Это не форма с клеймом FIE: цех заявляет 800N и шьёт белый крой той же посадки, что клубная линейка.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Плотность", "800N, заявка фабрики"],
      ["Ткань", "плотный полиэстер"],
      ["Застёжка", "смещённая молния"],
      ["Цех", "JINLU, Уси"],
      ["Куда", "турниры без марки FIE"],
    ]),
  },
  {
    id: "knickers-350",
    name: "Бриджи 350N",
    short: "Бриджи",
    line: "HUAYANG",
    weapons: ALL,
    category: "clothing",
    price: 3900,
    image: "/gear/knickers.jpg",
    blurb: "До колена, с резинкой под наколенник.",
    story:
      "Фехтовальные брюки до колена. Резинка держит край, чтобы ткань не задиралась в выпаде. Кроится в пару к клубной куртке.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitKnickers,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Плотность", "350N"],
      ["Длина", "ниже колена"],
      ["Пояс", "на пуговице и резинке"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "knickers-800",
    name: "Бриджи 800N",
    short: "Бриджи 800N",
    line: "JINLU",
    weapons: ALL,
    category: "clothing",
    price: 8600,
    image: "/gear/knickers.jpg",
    blurb: "Та же посадка, плотность турнирной куртки.",
    story:
      "Бриджи JINLU под куртку 800N. Имеет смысл брать парой: разная плотность на туловище и ногах на старте смотрится случайно.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitKnickers,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Плотность", "800N, заявка фабрики"],
      ["Длина", "ниже колена"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "plastron",
    name: "Нагрудник 350N",
    short: "Нагрудник",
    line: "FEIYING",
    weapons: ALL,
    category: "clothing",
    price: 2100,
    image: "/gear/plastron.jpg",
    blurb: "Пластина на бок вооружённой руки, под куртку.",
    story:
      "Подкуртник на одну сторону. Без него куртка формально не собрана: правила требуют второй слой именно на боку руки с оружием. Правый и левый шьются зеркально.",
    hand: true,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitPlastron,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Плотность", "350N"],
      ["Крой", "одна сторона груди и подмышка"],
      ["Цех", "FEIYING, Уси"],
      ["Обязательность", "под любую куртку"],
    ]),
  },
  {
    id: "mask-sabre-350",
    name: "Маска сабельная 350N",
    short: "Маска",
    line: "HUAYANG",
    weapons: ["sabre"],
    category: "mask",
    price: 5400,
    image: "/gear/mask-sabre.jpg",
    blurb: "Широкий ламе-воротник под сабельный удар.",
    story:
      "Сетка и большой металлический воротник, который накрывает шею. В сабле шея в зоне, поэтому тканевый «глухой» воротник сюда не подходит.",
    hand: false,
    sizeLabel: "Размер",
    sizes: MASK,
    fit: fitMask,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Класс", "350N"],
      ["Сетка", "нержавеющая"],
      ["Воротник", "ламе, широкий"],
      ["Подкладка", "съёмная"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "mask-sabre-1600",
    name: "Маска сабельная 1600N",
    short: "Маска 1600N",
    line: "JINLU",
    weapons: ["sabre"],
    category: "mask",
    price: 15600,
    image: "/gear/mask-sabre.jpg",
    blurb: "Та же сабельная посадка, сетка турнирного класса.",
    story:
      "1600N от JINLU для тех, кто уже ездит на старты. Воротник такой же широкий и токопроводящий. Клейма FIE нет — смотрите регламент своего турнира.",
    hand: false,
    sizeLabel: "Размер",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Класс", "1600N, заявка фабрики"],
      ["Сетка", "нержавеющая"],
      ["Воротник", "ламе, широкий"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "mask-epee-350",
    name: "Маска шпажная 350N",
    short: "Маска",
    line: "HUAYANG",
    weapons: ["epee"],
    category: "mask",
    price: 4600,
    image: "/gear/mask-epee.jpg",
    blurb: "Глухой тканевый воротник, без тока.",
    story:
      "У шпаги воротник не должен проводить. Здесь обычный холст, не ламе. Если надеть сабельную маску, аппарат может вести себя непредсказуемо.",
    hand: false,
    sizeLabel: "Размер",
    sizes: MASK,
    fit: fitMask,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Класс", "350N"],
      ["Сетка", "нержавеющая"],
      ["Воротник", "ткань, не проводит"],
      ["Подкладка", "съёмная"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "mask-epee-1600",
    name: "Маска шпажная 1600N",
    short: "Маска 1600N",
    line: "JINLU",
    weapons: ["epee"],
    category: "mask",
    price: 13200,
    image: "/gear/mask-epee.jpg",
    blurb: "Шпажная сетка 1600N, воротник по-прежнему глухой.",
    story:
      "Турнирная сетка без металлического нагрудника. Воротник остаётся тканевым — так и должно быть у шпаги.",
    hand: false,
    sizeLabel: "Размер",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Класс", "1600N, заявка фабрики"],
      ["Воротник", "ткань, не проводит"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "mask-foil-350",
    name: "Маска рапирная 350N",
    short: "Маска",
    line: "HUAYANG",
    weapons: ["foil"],
    category: "mask",
    price: 4900,
    image: "/gear/mask-foil.jpg",
    blurb: "Металлический воротник замыкает цепь рапиры.",
    story:
      "Прямоугольный ламе-воротник уже сабельного: у рапиры шея вне зоны, но воротник нужен, чтобы маска была в электрической цепи вместе с электрокурткой.",
    hand: false,
    sizeLabel: "Размер",
    sizes: MASK,
    fit: fitMask,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Класс", "350N"],
      ["Сетка", "нержавеющая"],
      ["Воротник", "ламе, прямоугольный"],
      ["Подкладка", "съёмная"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "mask-foil-1600",
    name: "Маска рапирная 1600N",
    short: "Маска 1600N",
    line: "JINLU",
    weapons: ["foil"],
    category: "mask",
    price: 14200,
    image: "/gear/mask-foil.jpg",
    blurb: "Рапирная сетка 1600N, воротник inox.",
    story:
      "Та же схема, что у клубной рапирной маски, но сетка толще. Воротник проводит. Для шпаги не брать.",
    hand: false,
    sizeLabel: "Размер",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Класс", "1600N, заявка фабрики"],
      ["Воротник", "ламе inox"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "lame-sabre",
    name: "Электрокуртка сабельная",
    short: "Ламе",
    line: "FEIYING",
    weapons: ["sabre"],
    category: "electric",
    price: 10900,
    image: "/gear/lame-sabre.jpg",
    blurb: "С рукавами: в сабле руки входят в зону.",
    story:
      "Металлическая куртка на туловище и оба рукава. Надевается на белую куртку, не вместо неё. Крокодил сзади сходится с личным проводом.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Ткань", "inox, токопроводящая"],
      ["Крой", "туловище и рукава"],
      ["Клипса", "крокодил сзади"],
      ["Стирка", "не стирать, протирать"],
      ["Цех", "FEIYING, Уси"],
    ]),
  },
  {
    id: "lame-sabre-pro",
    name: "Электрокуртка сабельная плотная",
    short: "Ламе плотное",
    line: "JINLU",
    weapons: ["sabre"],
    category: "electric",
    price: 17200,
    image: "/gear/lame-sabre.jpg",
    blurb: "Плотнее плетётся, меньше мёртвых зон на рукаве.",
    story:
      "Та же сабельная схема с рукавами, нить чаще. Имеет смысл, если клубная уже «молчит» на локте после сезона.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Ткань", "inox, плотное плетение"],
      ["Крой", "туловище и рукава"],
      ["Клипса", "крокодил сзади"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "lame-foil",
    name: "Электрокуртка рапирная",
    short: "Ламе",
    line: "FEIYING",
    weapons: ["foil"],
    category: "electric",
    price: 7400,
    image: "/gear/lame-foil.jpg",
    blurb: "Без рукавов — зона рапиры только туловище.",
    story:
      "Жилет из токопроводящей ткани. Рукава не нужны и даже мешают: укол в руку у рапиры не действителен. Поверх белой куртки.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Ткань", "inox, токопроводящая"],
      ["Крой", "без рукавов"],
      ["Клипса", "крокодил сзади"],
      ["Стирка", "не стирать, протирать"],
      ["Цех", "FEIYING, Уси"],
    ]),
  },
  {
    id: "lame-foil-pro",
    name: "Электрокуртка рапирная плотная",
    short: "Ламе плотное",
    line: "JINLU",
    weapons: ["foil"],
    category: "electric",
    price: 12800,
    image: "/gear/lame-foil.jpg",
    blurb: "Плотнее плетётся, крокодил сзади.",
    story:
      "Рапирный жилет JINLU. Тот же крой без рукавов, нить чаще — дольше живёт на груди, куда приходит большинство уколов.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Ткань", "inox, плотное плетение"],
      ["Крой", "без рукавов"],
      ["Клипса", "крокодил сзади"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "cord-bayonet",
    name: "Провод личный, 2 штыря",
    short: "Провод",
    line: "HUAYANG",
    weapons: ["sabre", "foil"],
    category: "electric",
    price: 1150,
    image: "/gear/cord.jpg",
    blurb: "Два штыря у оружия, три пина к катушке.",
    story:
      "Личный провод для сабли и рапиры. У шпаги другая вилка — этот не воткнётся как надо. Длина в этой партии цену не меняет.",
    hand: false,
    sizeLabel: "Длина",
    sizes: ["2 м", "3 м"],
    fit: fitCord,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["У оружия", "2 штыря"],
      ["К катушке", "3 пина"],
      ["Оружие", "сабля и рапира"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "cord-mask",
    name: "Провод масочный",
    short: "Масочный",
    line: "HUAYANG",
    weapons: ["sabre", "foil"],
    category: "electric",
    price: 690,
    image: "/gear/cord.jpg",
    blurb: "От маски к личному проводу. Шпаге не нужен.",
    story:
      "Короткая перемычка: маска должна быть в цепи вместе с электрокурткой. У шпаги масочного провода нет.",
    hand: false,
    sizeLabel: "Исполнение",
    sizes: ["стандарт"],
    fit: "Один размер. Крепится к маске и к личному проводу сзади, под курткой его почти не видно.",
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Куда", "маска → личный провод"],
      ["Оружие", "сабля и рапира"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "cord-epee",
    name: "Провод шпажный, 3 штыря",
    short: "Провод",
    line: "HUAYANG",
    weapons: ["epee"],
    category: "electric",
    price: 1290,
    image: "/gear/cord.jpg",
    blurb: "Три штыря со стороны шпаги.",
    story:
      "Шпажный личный провод. Два штыря от рапиры сюда не подходят: у шпаги в гарде три контакта. Электрокуртка в комплект не входит — её нет в виде оружия.",
    hand: false,
    sizeLabel: "Длина",
    sizes: ["2 м", "3 м"],
    fit: fitCord,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["У оружия", "3 штыря"],
      ["К катушке", "3 пина"],
      ["Ламе", "не используется"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "cord-epee-pro",
    name: "Провод шпажный экранированный",
    short: "Провод JINLU",
    line: "JINLU",
    weapons: ["epee"],
    category: "electric",
    price: 2400,
    image: "/gear/cord.jpg",
    blurb: "Плотнее экран — меньше ложных ламп.",
    story:
      "Тот же трёхштырьковый разъём, жила в более плотном экране. Берут, когда на зале катушка капризничает, а дешёвый провод уже меняли.",
    hand: false,
    sizeLabel: "Длина",
    sizes: ["2 м", "3 м"],
    fit: fitCord,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["У оружия", "3 штыря"],
      ["Экран", "плотный"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "glove-short",
    name: "Перчатка короткая",
    short: "Перчатка",
    line: "FEIYING",
    weapons: ["foil", "epee"],
    category: "glove",
    price: 2400,
    image: "/gear/glove.jpg",
    blurb: "Короткая манжета для рапиры и шпаги.",
    story:
      "Обычная фехтовальная перчатка. Для сабли коротка: там запястье в зоне и нужна длинная манжета. Ладонь усилена, тыльная сторона мягче.",
    hand: true,
    sizeLabel: "Размер",
    sizes: GLOVE,
    fit: fitGlove,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Манжета", "короткая"],
      ["Материал", "кожа, ладонь усилена"],
      ["Оружие", "рапира и шпага"],
      ["Цех", "FEIYING, Уси"],
    ]),
  },
  {
    id: "glove-sabre",
    name: "Перчатка сабельная",
    short: "Перчатка",
    line: "FEIYING",
    weapons: ["sabre"],
    category: "glove",
    price: 4100,
    image: "/gear/glove-sabre.jpg",
    blurb: "Длинная манжета закрывает запястье.",
    story:
      "Сабельная перчатка с жёсткой манжетой. Запястье в сабле поражается, короткая рапирная это не закрывает. Ток по манжете не идёт — для этого есть отдельная модель.",
    hand: true,
    sizeLabel: "Размер",
    sizes: SABRE_GLOVE,
    fit: fitSabreGlove,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Манжета", "длинная, с подкладом"],
      ["Ток", "не проводит"],
      ["Материал", "кожа"],
      ["Цех", "FEIYING, Уси"],
    ]),
  },
  {
    id: "glove-sabre-wire",
    name: "Перчатка сабельная с током",
    short: "Перчатка с током",
    line: "JINLU",
    weapons: ["sabre"],
    category: "glove",
    price: 6400,
    image: "/gear/glove-sabre.jpg",
    blurb: "Манжета из токопроводящей ткани.",
    story:
      "Длинная манжета плюс ламе-ткань, чтобы удар по запястью регистрировался увереннее. Надевается как обычная сабельная, размерный ряд тот же.",
    hand: true,
    sizeLabel: "Размер",
    sizes: SABRE_GLOVE,
    fit: fitSabreGlove,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Манжета", "длинная, ламе-ткань"],
      ["Ток", "проводит"],
      ["Цех", "JINLU, Уси"],
    ]),
  },
  {
    id: "shoes-piste",
    name: "Кроссовки «Пист»",
    short: "Обувь",
    line: "HUAYANG",
    weapons: ALL,
    category: "shoe",
    price: 5600,
    image: "/gear/shoes.jpg",
    blurb: "Тонкая подошва, чувствуется дорожка.",
    story:
      "Зальные туфли под металлическую дорожку. Подошва тонкая и не маркая, носок усилен. Подходят всем трём видам — оружие на колодку не влияет.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Подошва", "резина, немаркая"],
      ["Верх", "микрофибра"],
      ["Профиль", "низкий"],
      ["Цех", "HUAYANG, Уси"],
    ]),
  },
  {
    id: "shoes-low",
    name: "Кроссовки низкий профиль",
    short: "Обувь FEIYING",
    line: "FEIYING",
    weapons: ALL,
    category: "shoe",
    price: 7800,
    image: "/gear/shoes.jpg",
    blurb: "Ниже пятка, жёстче удержание.",
    story:
      "Та же идея тонкой дорожечной подошвы, но пятка сидит жёстче и меньше гуляет в серии флешей. Берут, когда клубная пара уже разносилась.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Подошва", "резина, тонкая"],
      ["Пятка", "жёсткий стакан"],
      ["Профиль", "ниже клубных"],
      ["Цех", "FEIYING, Уси"],
    ]),
  },
  {
    id: "jacket-alpha",
    name: "Куртка Alpha 350N",
    short: "Куртка Alpha",
    line: "alphastar",
    weapons: ALL,
    category: "clothing",
    price: 14900,
    image: "/gear/jacket.jpg",
    blurb: "Клубный крой Allstar Alpha. Молния смещена.",
    story:
      "Линейка Alpha, которую ищут как Alphastar. Плотность 350N по заявке Allstar, посадка свободнее турнирных 800N. Нагрудник под куртку всё равно обязателен. Клейма FIE на этой партии нет.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 10–16 дней",
    specs: specs([
      ["Плотность", "350N, заявка Allstar"],
      ["Линейка", "Alpha"],
      ["Застёжка", "смещённая молния"],
      ["Марка", "Allstar, Ройтлинген"],
      ["Куда", "клуб"],
    ]),
  },
  {
    id: "mask-uhlmann",
    name: "Маска Uhlmann",
    short: "Маска Uhlmann",
    line: "uhlmann",
    weapons: ["foil"],
    category: "mask",
    price: 27400,
    image: "/gear/mask-foil.jpg",
    blurb: "Рапирная, с металлическим воротником.",
    story:
      "Немецкая маска под рапиру: воротник проводит ток и замыкает цепь вместе с ламе. На шпагу этот крой не берут — там воротник должен быть глухим.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "рапира"],
      ["Воротник", "металлический"],
      ["Сетка", "сталь"],
      ["Марка", "Uhlmann"],
      ["Куда", "клуб и старты без проверки клейма"],
    ]),
  },
  {
    id: "shoes-lp",
    name: "Туфли Leon Paul",
    short: "Туфли LP",
    line: "leon-paul",
    weapons: ALL,
    category: "shoe",
    price: 16800,
    image: "/gear/shoes.jpg",
    blurb: "Узкая колодка, подошва почти без каблука.",
    story:
      "Лондонская пара под металлическую дорожку. Пятка держит серию флешей лучше клубных туфель Уси, носок не разъезжается. Оружие на колодку не влияет.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Подошва", "тонкая, немаркая"],
      ["Колодка", "узкая"],
      ["Профиль", "низкий"],
      ["Марка", "Leon Paul, Лондон"],
    ]),
  },
  {
    id: "knickers-pbt",
    name: "Бриджи PBT стретч",
    short: "Бриджи PBT",
    line: "pbt",
    weapons: ALL,
    category: "clothing",
    price: 9200,
    image: "/gear/knickers.jpg",
    blurb: "Тянутся в выпаде, край под коленом.",
    story:
      "Венгерские бриджи ближе к телу, чем хлопок. Резинка не даёт краю задраться. Имеет смысл мерить вместе с курткой: стретч садится на размер плотнее.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitKnickers,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Ткань", "стретч"],
      ["Длина", "ниже колена"],
      ["Марка", "PBT, Будапешт"],
      ["Куда", "зал"],
    ]),
  },
  {
    id: "lame-fwf",
    name: "Ламе FWF сабельное",
    short: "Ламе FWF",
    line: "fwf",
    weapons: ["sabre"],
    category: "electric",
    price: 18900,
    image: "/gear/lame-sabre.jpg",
    blurb: "С рукавами. Удар в предплечье должен замыкаться.",
    story:
      "Сабельная электрокуртка FWF закрывает руки. Это не защитная куртка: под ламе остаются белая куртка и нагрудник. Провод к маске в комплект не входит.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Крой", "с рукавами"],
      ["Материал", "токопроводящая ткань"],
      ["Марка", "FWF"],
    ]),
  },
  {
    id: "mask-prieur",
    name: "Маска Prieur шпажная",
    short: "Маска Prieur",
    line: "prieur",
    weapons: ["epee"],
    category: "mask",
    price: 15600,
    image: "/gear/mask-epee.jpg",
    blurb: "Глухой тканевый воротник, без тока.",
    story:
      "На шпаге шея не должна проводить. Воротник Prieur тканевый и сидит плотно, чтобы клинок не прошёл сбоку. Рапирный металлический воротник сюда не подходит.",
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
    id: "glove-carmimari",
    name: "Перчатка Carmimari",
    short: "Перчатка Carmimari",
    line: "carmimari",
    weapons: ["foil", "epee"],
    category: "glove",
    price: 6100,
    image: "/gear/glove.jpg",
    blurb: "Короткая. На рапиру и шпагу.",
    story:
      "Итальянская перчатка без сабельной манжеты. Номер — обхват ладони. Правая, если оружие в правой руке.",
    hand: true,
    sizeLabel: "Ладонь, см",
    sizes: GLOVE,
    fit: fitGlove,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "рапира и шпага"],
      ["Манжета", "короткая"],
      ["Марка", "Carmimari"],
    ]),
  },
  {
    id: "jacket-stm",
    name: "Куртка СтМ 350N",
    short: "Куртка СтМ",
    line: "stm",
    weapons: ALL,
    category: "clothing",
    price: 7800,
    image: "/gear/jacket.jpg",
    blurb: "Клубная. Клинки СтМ здесь не продаём.",
    story:
      "Белая куртка под маркой СтМ. Молния смещена от центра, плотность 350N по заявке поставщика. Клинки и проклейка в эту витрину не входят.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 10–14 дней",
    specs: specs([
      ["Плотность", "350N, заявка поставщика"],
      ["Застёжка", "смещённая молния"],
      ["Марка", "СтМ"],
      ["Куда", "клуб"],
    ]),
  },
  {
    id: "lame-absolute",
    name: "Ламе Absolute рапирное",
    short: "Ламе Absolute",
    line: "absolute",
    weapons: ["foil"],
    category: "electric",
    price: 11200,
    image: "/gear/lame-foil.jpg",
    blurb: "Без рукавов. Поражаемая поверхность — туловище.",
    story:
      "Рапирное ламе Absolute сидит поверх куртки и не закрывает руки: они вне зачёта. Складка под курткой означает, что размер велик.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "рапира"],
      ["Крой", "без рукавов"],
      ["Марка", "Absolute, США"],
    ]),
  },
  {
    id: "glove-bg",
    name: "Перчатка Blue Gauntlet",
    short: "Перчатка BG",
    line: "bg",
    weapons: ["sabre"],
    category: "glove",
    price: 7200,
    image: "/gear/glove-sabre.jpg",
    blurb: "Длинная манжета на рукав куртки.",
    story:
      "Сабельная перчатка Blue Gauntlet. Манжета должна перекрывать рукав, а не заканчиваться на запястье. Токопроводящий вариант лежит отдельно, в электродах.",
    hand: true,
    sizeLabel: "Манжета",
    sizes: SABRE_GLOVE,
    fit: fitSabreGlove,
    stock: "Под заказ · 12–18 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Манжета", "длинная"],
      ["Марка", "Blue Gauntlet"],
    ]),
  },
  {
    id: "jacket-klinok",
    name: "Куртка «Клинок» 350N",
    short: "Куртка Клинок",
    line: "klinok",
    weapons: ALL,
    category: "clothing",
    price: 6900,
    image: "/gear/jacket.jpg",
    blurb: "Московская клубная. Под неё нужен нагрудник.",
    story:
      "Белая куртка полки «Клинок» для учебной группы. Европейский размер по груди поверх пластины. Турнирный класс и клеймо FIE не заявлены.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Со склада · отправка 3 дня",
    specs: specs([
      ["Плотность", "350N, заявка поставщика"],
      ["Застёжка", "смещённая молния"],
      ["Марка", "Клинок, Москва"],
      ["Куда", "учебная группа"],
    ]),
  },
  {
    id: "mask-ilman",
    name: "Маска Ilman рапирная",
    short: "Маска Ilman",
    line: "ilman",
    weapons: ["foil"],
    category: "mask",
    price: 8400,
    image: "/gear/mask-foil.jpg",
    blurb: "Металлический воротник, ремень на затылке.",
    story:
      "Клубная рапирная маска Ilman. Воротник проводит ток и встречается с ламе. На шпагу не подходит: там воротник должен быть тканевым.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Со склада · отправка 3 дня",
    specs: specs([
      ["Оружие", "рапира"],
      ["Воротник", "металлический"],
      ["Марка", "Ilman"],
      ["Куда", "учебная группа"],
    ]),
  },
  {
    id: "jacket-radical",
    name: "Куртка Radical стретч",
    short: "Куртка Radical",
    line: "radical",
    weapons: ALL,
    category: "clothing",
    price: 21400,
    image: "/gear/jacket.jpg",
    blurb: "Тянется в флеше. 800N по заявке марки.",
    story:
      "Английский стретч вместо плотного хлопка. Цех заявляет турнирную плотность. Клейма FIE на партии, которая едет к нам, нет — это написано прямо, чтобы не путать с омологированной формой.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitJacket,
    stock: "Под заказ · 14–21 день",
    specs: specs([
      ["Плотность", "800N, заявка Radical"],
      ["Ткань", "стретч"],
      ["Марка", "Radical, Великобритания"],
      ["Куда", "зал и старты без клейма FIE"],
    ]),
  },
  {
    id: "glove-santelli",
    name: "Перчатка Santelli",
    short: "Перчатка Santelli",
    line: "santelli",
    weapons: ["foil", "epee"],
    category: "glove",
    price: 8900,
    image: "/gear/glove.jpg",
    blurb: "Короткая, с держащим слоем на ладони.",
    story:
      "Нью-йоркская короткая перчатка. Ладонь не скользит по рукояти. Для сабли манжета слишком короткая — там нужна отдельная модель.",
    hand: true,
    sizeLabel: "Ладонь, см",
    sizes: GLOVE,
    fit: fitGlove,
    stock: "Под заказ · 16–22 дня",
    specs: specs([
      ["Оружие", "рапира и шпага"],
      ["Манжета", "короткая"],
      ["Ладонь", "держащий слой"],
      ["Марка", "Santelli"],
    ]),
  },
  {
    id: "mask-gajardoni",
    name: "Маска Gajardoni сабельная",
    short: "Маска Gajardoni",
    line: "gajardoni",
    weapons: ["sabre"],
    category: "mask",
    price: 13200,
    image: "/gear/mask-sabre.jpg",
    blurb: "Широкий токопроводящий ворот. Клинки не продаём.",
    story:
      "Сабельная маска: ворот из токопроводящей ткани, потому что шея в зоне и удар, и укола. Клинки Gajardoni в каталог не входят.",
    hand: false,
    sizeLabel: "Обхват",
    sizes: MASK,
    fit: fitMask,
    stock: "Под заказ · 14–20 дней",
    specs: specs([
      ["Оружие", "сабля"],
      ["Воротник", "ламе, широкий"],
      ["Марка", "Gajardoni"],
    ]),
  },
  {
    id: "lame-winner",
    name: "Ламе Winner рапирное",
    short: "Ламе Winner",
    line: "winner",
    weapons: ["foil"],
    category: "electric",
    price: 4800,
    image: "/gear/lame-foil.jpg",
    blurb: "Цех Уси. Без рукавов, дешевле немецкого.",
    story:
      "Рапирное ламе Winner. Нержавеющая нить, крой по туловищу. Масочный провод докупается отдельно: без него воротник маски не встанет в цепь.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: EU,
    fit: fitLame,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Оружие", "рапира"],
      ["Крой", "без рукавов"],
      ["Цех", "Winner, Уси"],
    ]),
  },
  {
    id: "shoes-folo",
    name: "Туфли Folo",
    short: "Туфли Folo",
    line: "folo",
    weapons: ALL,
    category: "shoe",
    price: 6100,
    image: "/gear/shoes.jpg",
    blurb: "Тонкая подошва, узкая колодка.",
    story:
      "Зальные туфли цеха Folo. Подошва не маркая и достаточно тонкая, чтобы слышать дорожку. На три вида оружия одна и та же пара.",
    hand: false,
    sizeLabel: "Размер EU",
    sizes: SHOE,
    fit: fitShoe,
    stock: "На складе Уси · отправка 2 дня",
    specs: specs([
      ["Подошва", "резина, немаркая"],
      ["Колодка", "узкая"],
      ["Цех", "Folo, Уси"],
    ]),
  },
];

const kitIds: Record<WeaponId, string[]> = {
  sabre: ["jacket-350", "mask-sabre-350", "lame-sabre", "glove-sabre", "shoes-piste"],
  epee: ["jacket-350", "mask-epee-350", "cord-epee", "glove-short", "shoes-piste"],
  foil: ["jacket-350", "mask-foil-350", "lame-foil", "glove-short", "shoes-piste"],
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
    return "Куртка, бриджи и нагрудник. 350N — клуб, 800N — турнирный класс JINLU без марки FIE. Нагрудник обязателен под любую куртку.";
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
