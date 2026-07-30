export type RecipeIngredient = {
  name: string;
  label: string;
  quantity: number;
};

export type Recipe = {
  name: string;
  label: string;
  aliases: string[];
  ingredients: RecipeIngredient[];
};

const ingredient = (
  name: string,
  label: string,
  quantity: number,
): RecipeIngredient => ({ name, label, quantity });

export const recipes: Recipe[] = [
  {
    name: "Gnome Cannon",
    label: "地精大炮",
    aliases: ["大炮", "炮"],
    ingredients: [
      ingredient("Grabble", "化学材料", 3),
      ingredient("Gnomium", "地精矿", 2),
    ],
  },
  {
    name: "Potion Station",
    label: "药水台",
    aliases: ["药水站", "炼药台", "Potion Table"],
    ingredients: [
      ingredient("Fraggles", "碎片", 2),
      ingredient("Grabble", "化学材料", 2),
    ],
  },
  {
    name: "Toilet",
    label: "马桶",
    aliases: ["厕所"],
    ingredients: [
      ingredient("Plasto", "塑料", 2),
      ingredient("Fraggles", "碎片", 2),
    ],
  },
  {
    name: "Table",
    label: "桌子",
    aliases: ["桌"],
    ingredients: [ingredient("Grabble", "化学材料", 2)],
  },
  {
    name: "Karma Observer",
    label: "因果观察器",
    aliases: ["Karma观测器", "观察器"],
    ingredients: [
      ingredient("Gnomium", "地精矿", 1),
      ingredient("Grabble", "化学材料", 1),
    ],
  },
  {
    name: "Equipment Stand",
    label: "装备架",
    aliases: ["装备展示架"],
    ingredients: [
      ingredient("Grabble", "化学材料", 2),
      ingredient("Clonk", "金属", 2),
    ],
  },
  {
    name: "Stand",
    label: "置物架",
    aliases: ["支架"],
    ingredients: [ingredient("Clonk", "金属", 2)],
  },
  {
    name: "Chair",
    label: "椅子",
    aliases: ["椅"],
    ingredients: [ingredient("Grabble", "化学材料", 1)],
  },
  {
    name: "Repackager",
    label: "重新包装机",
    aliases: ["打包机", "药水打包机"],
    ingredients: [
      ingredient("Gnomium", "地精矿", 2),
      ingredient("Grabble", "化学材料", 2),
    ],
  },
  {
    name: "Flight Potion",
    label: "飞行药水",
    aliases: ["飞行药剂"],
    ingredients: [
      ingredient("Scrags", "布料", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Strength Potion",
    label: "力量药水",
    aliases: ["力量药剂"],
    ingredients: [
      ingredient("Boar Tusk", "野猪獠牙", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Health Potion",
    label: "生命药水",
    aliases: ["治疗药水", "回血药", "生命药剂"],
    ingredients: [
      ingredient("Scrapling", "废料", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Confusion Potion",
    label: "混乱药水",
    aliases: ["迷惑药水", "混乱药剂"],
    ingredients: [
      ingredient("Plasto", "塑料", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Mobility Potion",
    label: "机动药水",
    aliases: ["移动药水", "机动药剂", "速度药水"],
    ingredients: [
      ingredient("Grabble", "化学材料", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Sleep Potion",
    label: "睡眠药水",
    aliases: ["催眠药水", "睡眠药剂"],
    ingredients: [
      ingredient("Clonk", "金属", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Stamina Potion",
    label: "耐力药水",
    aliases: ["体力药水", "耐力药剂"],
    ingredients: [
      ingredient("Grabble", "化学材料", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Fart Potion",
    label: "臭气药水",
    aliases: ["放屁药水", "屁药水"],
    ingredients: [
      ingredient("Poopling", "便便材料", 1),
      ingredient("Fraggles", "碎片", 1),
    ],
  },
  {
    name: "Smacker",
    label: "大拍子",
    aliases: ["拍子", "金属球棒", "Metal Bat"],
    ingredients: [ingredient("Clonk", "金属", 3)],
  },
  {
    name: "Backpack",
    label: "背包",
    aliases: ["升级背包", "Upgraded Backpack"],
    ingredients: [ingredient("Scrags", "布料", 2)],
  },
  {
    name: "Spring Shoes",
    label: "弹簧鞋",
    aliases: ["弹跳鞋", "Spring-Loaded Shoes"],
    ingredients: [
      ingredient("Clonk", "金属", 1),
      ingredient("Plasto", "塑料", 2),
    ],
  },
  {
    name: "Helmet",
    label: "头盔",
    aliases: ["安全帽"],
    ingredients: [ingredient("Plasto", "塑料", 2)],
  },
  {
    name: "Pickaxe",
    label: "镐",
    aliases: ["矿镐", "十字镐", "稿子"],
    ingredients: [
      ingredient("Clonk", "金属", 3),
      ingredient("Plasto", "塑料", 1),
    ],
  },
  {
    name: "Eyeglass",
    label: "望远镜",
    aliases: ["眼镜"],
    ingredients: [ingredient("Fraggles", "碎片", 2)],
  },
  {
    name: "Glue Gloves",
    label: "黏胶手套",
    aliases: ["粘胶手套", "黏性手套", "Sticky Gloves"],
    ingredients: [
      ingredient("Plasto", "塑料", 3),
      ingredient("Scrags", "布料", 1),
    ],
  },
  {
    name: "Boxing Gloves",
    label: "拳击手套",
    aliases: ["拳套"],
    ingredients: [ingredient("Scrags", "布料", 3)],
  },
  {
    name: "Gnomium Gloves",
    label: "地精矿手套",
    aliases: ["地精手套", "矿石手套"],
    ingredients: [
      ingredient("Gnomium", "地精矿", 3),
      ingredient("Fraggles", "碎片", 2),
    ],
  },
  {
    name: "Slingshot",
    label: "弹弓",
    aliases: ["投石器"],
    ingredients: [ingredient("Grabble", "化学材料", 2)],
  },
  {
    name: "Blowgun",
    label: "吹箭筒",
    aliases: ["吹箭", "吹管"],
    ingredients: [ingredient("Grabble", "化学材料", 1)],
  },
  {
    name: "Grappling Hook",
    label: "抓钩",
    aliases: ["钩爪", "绳钩"],
    ingredients: [
      ingredient("Clonk", "金属", 3),
      ingredient("Gnomium", "地精矿", 2),
    ],
  },
  {
    name: "Glider",
    label: "滑翔翼",
    aliases: ["滑翔伞"],
    ingredients: [
      ingredient("Scrags", "布料", 3),
      ingredient("Fraggles", "碎片", 2),
    ],
  },
  {
    name: "Marble Gun",
    label: "弹珠枪",
    aliases: ["玻璃珠枪"],
    ingredients: [
      ingredient("Plasto", "塑料", 3),
      ingredient("Clonk", "金属", 2),
    ],
  },
];

