export const brandOrder = [
  "allstar",
  "uhlmann",
  "leon-paul",
  "pbt",
  "fwf",
  "prieur",
  "stm",
  "absolute",
  "bg",
] as const;

export type BrandId = (typeof brandOrder)[number];

export type Brand = {
  id: BrandId;
  name: string;
  place: string;
  blurb: string;
  story: string;
};

export const brands: Record<BrandId, Brand> = {
  allstar: {
    id: "allstar",
    name: "Allstar",
    place: "Ройтлинген",
    blurb: "Немецкий дом с 1960-х. Форма, маски, ламе, перчатки и туфли Azza.",
    story:
      "Allstar шьёт защитную экипировку в Ройтлингене. Клубная линейка Alpha — 350N, турнирная Startex — 800N. Отдельного бренда Alphastar нет: так иногда ищут Alpha.",
  },
  uhlmann: {
    id: "uhlmann",
    name: "Uhlmann",
    place: "Германия",
    blurb: "Сосед Allstar. Линейка Olympia и сабельные ламе.",
    story:
      "Uhlmann Fechtsport делает форму, маски и электрокуртки. Olympia — их турнирный крой 800N, по посадке чуть свободнее лондонского стретча.",
  },
  "leon-paul": {
    id: "leon-paul",
    name: "Leon Paul",
    place: "Лондон",
    blurb: "С 1921 года. Куртка Apex, маски и ламе собственного кроя.",
    story:
      "Семейный дом в Лондоне. Apex — их стретч-куртка, туфли и перчатки шьют под ту же зальную работу. Клинки в эту витрину не входят.",
  },
  pbt: {
    id: "pbt",
    name: "PBT",
    place: "Будапешт",
    blurb: "Венгерская форма, провода и туфли. С 1991 года.",
    story:
      "PBT закрывает зал целиком: нагрудник, перчатку, шпажный провод и обувь. Стретч садится плотнее немецкого хлопка — размер сверяйте по их сетке.",
  },
  fwf: {
    id: "fwf",
    name: "FWF",
    place: "Германия",
    blurb: "Маски и электрокуртки. Сабельное ламе — с рукавами.",
    story:
      "FWF знают по ламе и маскам. Сабельная электрокуртка закрывает руки: иначе удар в предплечье не замыкает цепь. Это не замена белой куртке.",
  },
  prieur: {
    id: "prieur",
    name: "Prieur",
    place: "Франция",
    blurb: "Французские маски. У шпаги воротник тканевый.",
    story:
      "Prieur Sports делает маски под конкретное оружие. Шпажный воротник глухой и не проводит ток. Рапирную сетку с металлом сюда не подставляют.",
  },
  stm: {
    id: "stm",
    name: "StM",
    place: "с 1988",
    blurb: "Своя форма и клинки. В каталоге только куртка.",
    story:
      "StM с 1988 года выпускает клинки, аппараты и защитную одежду. Клинки витрина не продаёт — на полке клубная куртка 350N их швейного производства.",
  },
  absolute: {
    id: "absolute",
    name: "Absolute",
    place: "США",
    blurb: "Absolute Fencing Gear, с 2004 года. Клубные туфли.",
    story:
      "Американский дом полного цикла. Здесь — зальные туфли: тонкая подошва, общая колодка на три вида оружия.",
  },
  bg: {
    id: "bg",
    name: "Blue Gauntlet",
    place: "США",
    blurb: "Сабельная перчатка с длинной манжетой и туфли для зала.",
    story:
      "Blue Gauntlet шьёт манжету, которая заходит на рукав куртки. Иначе запястье на сабле остаётся голым. Туфли — отдельная пара, на все три вида.",
  },
};

export function isBrand(value: unknown): value is BrandId {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(brands, value);
}
