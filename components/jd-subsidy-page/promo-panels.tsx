import { ChevronLeft, Flame, Gift, Star } from "lucide-react"

export function PromoPanels() {
  return (
    <div className="bg-gradient-to-b from-[#ff3f31] to-[#f5f5f5] px-2 pb-2 pt-1">
      <div className="flex gap-2">
        <div className="min-w-0 flex-[1.45] rounded-lg bg-[#fff8f0] p-1.5 shadow-sm min-[375px]:p-2">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2b1a12] min-[375px]:text-base">天天领补贴</span>
            <span className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#7a4b25]">明天再来</span>
          </div>
          <div className="mb-1.5 flex items-center justify-between gap-1 text-xs">
            {["第1天", "第2天", "第3天"].map((day, index) => (
              <div key={day} className="flex flex-1 flex-col items-center gap-0.5">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full ${
                    index === 0 ? "bg-[#ff5a30] text-white" : "border border-[#f0b5a0] bg-white text-[#ff5a30]"
                  }`}
                >
                  {index === 0 ? "✓" : ""}
                </span>
                <span className="text-[10px] text-[#7d6254]">{day}</span>
              </div>
            ))}
          </div>
          <button className="flex h-7 w-full items-center justify-center rounded border border-[#ffb89e] bg-white text-xs font-bold text-[#ff5432] transition-colors active:bg-[#fff0e8]">
            查看奖励 <ChevronLeft className="h-3 w-3 rotate-180" />
          </button>
        </div>

        <div className="flex w-[27%] min-w-20 flex-col items-center rounded-lg bg-white p-1.5 shadow-sm min-[375px]:p-2">
          <span className="mb-1 text-center text-xs font-extrabold leading-tight text-[#2b1a12] min-[375px]:text-sm">大牌1元抢</span>
          <div className="relative flex h-14 w-16 items-end justify-center overflow-hidden rounded bg-gradient-to-b from-white to-[#fff1d5]">
            <Gift className="mb-1 h-9 w-9 text-[#df7b28]" strokeWidth={2.2} />
            <div className="absolute inset-x-1 bottom-0 rounded-sm bg-[#ff5a30] py-0.5 text-center text-xs font-bold text-white">
              ¥1
            </div>
          </div>
        </div>

        <div className="flex w-[27%] min-w-20 flex-col items-center rounded-lg bg-[#fffdea] p-1.5 shadow-sm min-[375px]:p-2">
          <span className="mb-1 text-center text-xs font-extrabold leading-tight text-[#7a4b10] min-[375px]:text-sm">百补热卖榜</span>
          <div className="relative flex h-14 w-16 items-center justify-center rounded bg-white">
            <Flame className="h-8 w-8 text-[#ff7130]" />
            <Star className="absolute right-2 top-1 h-3 w-3 fill-[#ffd25c] text-[#ffd25c]" />
          </div>
          <span className="mt-1 block text-center text-xs text-[#7d6254]">跟着榜单买</span>
        </div>
      </div>
    </div>
  )
}
