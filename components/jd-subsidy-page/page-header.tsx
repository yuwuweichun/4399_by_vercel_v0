import {
  BadgePercent,
  ChevronLeft,
  Landmark,
  MoreHorizontal,
  Package,
  RotateCw,
  Search,
  Share2,
  ShoppingCart,
  UtensilsCrossed,
} from "lucide-react"

import type { Category } from "@/lib/jd-subsidy-data"

type PageHeaderProps = {
  categories: Category[]
  searchText: string
}

export function PageHeader({ categories, searchText }: PageHeaderProps) {
  const icons = {
    landmark: Landmark,
    "badge-percent": BadgePercent,
    "shopping-cart": ShoppingCart,
    utensils: UtensilsCrossed,
    package: Package,
  } as const

  return (
    <div className="bg-gradient-to-b from-[#ff7a35] via-[#ff5432] to-[#ff3f31] text-white">
      <div className="flex h-11 items-center justify-between px-2">
        <ChevronLeft className="h-6 w-6 flex-shrink-0" />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-0.5 px-0.5 min-[375px]:gap-1 min-[375px]:px-1">
          <span className="truncate text-lg font-extrabold leading-none min-[375px]:text-xl">国家补贴</span>
          <span className="text-base font-bold leading-none">×</span>
          <span className="rounded-sm bg-[#fff0b8] px-1 py-0.5 text-lg font-extrabold leading-none text-[#ff4b22] min-[375px]:px-1.5 min-[375px]:text-xl">
            百亿补贴
          </span>
        </div>
        <div className="flex flex-shrink-0 items-center gap-1.5 min-[375px]:gap-2.5">
          <RotateCw className="h-5 w-5" />
          <Share2 className="h-5 w-5" />
          <MoreHorizontal className="h-5 w-5" />
        </div>
      </div>

      <div className="px-2 pb-2">
        <div className="flex h-9 items-center rounded-lg bg-white px-2 shadow-sm">
          <Search className="mr-2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchText}
            readOnly
            className="flex-1 bg-transparent text-sm text-gray-700 outline-none"
          />
          <button className="rounded-md bg-[#ff5a30] px-3 py-1 text-sm font-semibold text-white">搜索</button>
        </div>
      </div>

      <div className="flex justify-between px-2 pb-2">
        {categories.map((category) => (
          <button key={category.name} className="flex min-w-0 flex-1 flex-col items-center transition-transform active:scale-95">
            <div
              className={`mb-1 flex h-11 w-11 items-center justify-center rounded-full ${
                category.active ? "bg-[#fff0bf] text-[#ff5432]" : "bg-white/25 text-white"
              }`}
            >
              {(() => {
                const Icon = icons[category.icon]
                return <Icon className="h-5 w-5" strokeWidth={2.4} />
              })()}
            </div>
            <span
              className={`max-w-full rounded-full px-1.5 py-0.5 text-xs leading-none ${
                category.active ? "bg-[#ff4b26] font-bold text-white shadow-sm" : "text-white"
              }`}
            >
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
