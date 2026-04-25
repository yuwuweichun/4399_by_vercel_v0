export type Product = {
  id: number
  title: string
  tags: string[]
  features: string[]
  originalPrice?: number
  subsidyPrice?: number
  subsidyAmount?: number | null
  label?: string
  coupon?: number
  countdown?: string
  imageLabel: string
  imageAccentFrom: string
  imageAccentTo: string
  imageVariant: "rice" | "oil" | "diaper" | "chair" | "toothpaste" | "fridge"
  compact?: boolean
}

export type Category = {
  name: string
  icon: "landmark" | "badge-percent" | "shopping-cart" | "utensils" | "package"
  active: boolean
}

export type BottomNavItem = {
  name: string
  icon: "home" | "grid" | "message" | "cart" | "user"
  active: boolean
  badge?: string
}

export const SEARCH_TEXT = "拼豆全套"

export const tabs = ["推荐", "加倍补", "PLUS加补", "超级比一比", "母婴", "蛋类"]

export const categories: Category[] = [
  { name: "国家补贴", icon: "landmark", active: true },
  { name: "百亿补贴", icon: "badge-percent", active: false },
  { name: "百亿超市", icon: "shopping-cart", active: false },
  { name: "外卖百补", icon: "utensils", active: false },
  { name: "京...", icon: "package", active: false },
]

export const bottomNavItems: BottomNavItem[] = [
  { name: "首页", icon: "home", active: true },
  { name: "分类", icon: "grid", active: false },
  { name: "消息", icon: "message", active: false, badge: "9+" },
  { name: "购物车", icon: "cart", active: false },
  { name: "我的", icon: "user", active: false },
]

export const products: Product[] = [
  {
    id: 1,
    title: "金龙鱼 五常大米 粒粒溢香10斤",
    tags: ["自营", "百亿超市", "买贵双倍赔", "包邮"],
    features: ["正宗五常", "甄选稻种", "生态佳品"],
    originalPrice: 65.9,
    subsidyPrice: 36.04,
    subsidyAmount: 29.45,
    label: "日常价",
    imageLabel: "五常大米",
    imageAccentFrom: "#f8f0b2",
    imageAccentTo: "#eeb74a",
    imageVariant: "rice",
  },
  {
    id: 2,
    title: "金龙鱼特香低芥酸菜籽油5L",
    tags: ["自营", "频道专享", "百亿超市", "买贵双倍赔", "包邮"],
    features: ["营养健康", "色泽金黄", "非转基因"],
    originalPrice: 76.01,
    subsidyPrice: 42.59,
    subsidyAmount: 33.01,
    label: "日常价",
    coupon: 6,
    countdown: "11:00:08",
    imageLabel: "菜籽油",
    imageAccentFrom: "#f3d585",
    imageAccentTo: "#a86f1d",
    imageVariant: "oil",
  },
  {
    id: 3,
    title: "babycare一整夜纸尿裤M50片",
    tags: ["自营"],
    features: ["政府补贴·已减7.94元", "红屁屁退货无忧", "品牌直供", "安心品质", "一片一整夜"],
    originalPrice: 107.78,
    subsidyPrice: 71.41,
    subsidyAmount: null,
    label: "补贴到手价",
    imageLabel: "纸尿裤",
    imageAccentFrom: "#b9c5ff",
    imageAccentTo: "#5374c7",
    imageVariant: "diaper",
  },
  {
    id: 4,
    title: "可优比多功能餐椅可折叠",
    tags: ["自营"],
    features: ["政府补贴·已减20.61元", "7天无理由退货"],
    originalPrice: 189,
    subsidyPrice: 129.9,
    subsidyAmount: 20.61,
    label: "补贴到手价",
    imageLabel: "儿童餐椅",
    imageAccentFrom: "#f2e3d2",
    imageAccentTo: "#cba372",
    imageVariant: "chair",
    compact: true,
  },
  {
    id: 5,
    title: "云南白药牙膏6支装640g送牙刷杯",
    tags: ["自营", "百亿超市", "买贵双倍赔", "包邮"],
    features: ["已售1万+", "草本清新", "家庭装"],
    originalPrice: 71.8,
    subsidyPrice: 56.99,
    subsidyAmount: 8.02,
    label: "日常价",
    imageLabel: "家庭牙膏",
    imageAccentFrom: "#d7f0ea",
    imageAccentTo: "#58a79a",
    imageVariant: "toothpaste",
  },
  {
    id: 6,
    title: "海尔620L超大冷冻对开门冰箱",
    tags: ["自营", "国家补贴·领后减600.66元", "买贵双倍赔", "包邮"],
    features: ["全网热销系列", "每天不到一度电", "节能保鲜"],
    originalPrice: 4233,
    subsidyPrice: 3403.76,
    subsidyAmount: 1066.66,
    label: "补贴领后价",
    imageLabel: "海尔冰箱",
    imageAccentFrom: "#d9dfe8",
    imageAccentTo: "#536174",
    imageVariant: "fridge",
  },
]

export const auditSnapshot = {
  reusableParts: [
    "顶部到商品列表的整体信息架构",
    "橙红色电商视觉方向",
    "Tab 切换状态",
    "商品卡片的价格与补贴信息层级",
  ],
  placeholderParts: [
    "频道区和商品图使用 emoji",
    "数据直接内联在 app/page.tsx",
    "缺少底部导航等完整移动端收口区域",
    "远程占位资源和简化卡片细节仍较明显",
  ],
  missingSections: [
    "更完整的底部导航",
    "更贴近截图的悬浮入口样式",
    "更多商品卡片密度与变体",
  ],
}
