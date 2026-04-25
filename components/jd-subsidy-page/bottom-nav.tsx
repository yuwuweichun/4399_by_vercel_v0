import { Grid3X3, Home, MessageCircle, ShoppingCart, UserRound } from "lucide-react"

import type { BottomNavItem } from "@/lib/jd-subsidy-data"

type BottomNavProps = {
  items: BottomNavItem[]
}

export function BottomNav({ items }: BottomNavProps) {
  const icons = {
    home: Home,
    grid: Grid3X3,
    message: MessageCircle,
    cart: ShoppingCart,
    user: UserRound,
  } as const

  return (
    <nav className="bottom-nav-safe fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-black/5 bg-white/95 px-2 pt-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = icons[item.icon]

          return (
            <button
              key={item.name}
              className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] transition-transform active:scale-95 ${
                item.active ? "font-semibold text-[#ff4444]" : "text-gray-500"
              }`}
            >
              <span
                className={`relative flex h-6 w-8 items-center justify-center rounded-full ${
                  item.active ? "bg-orange-50" : ""
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={item.active ? 2.5 : 2} />
                {item.badge ? (
                  <span className="absolute -right-1 -top-1 rounded-full bg-[#ff4444] px-1 text-[9px] leading-3 text-white">
                    {item.badge}
                  </span>
                ) : null}
              </span>
              <span>{item.name}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
