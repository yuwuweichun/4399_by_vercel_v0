type TabStripProps = {
  activeTab: string
  tabs: string[]
  onTabChange: (tab: string) => void
}

export function TabStrip({ activeTab, tabs, onTabChange }: TabStripProps) {
  return (
    <div className="sticky top-0 z-10 border-b border-gray-100 bg-white">
      <div className="flex items-center gap-5 overflow-x-auto px-2.5 pt-2.5 pb-1.5 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`relative h-8 whitespace-nowrap text-[15px] transition-transform active:scale-95 ${
              activeTab === tab ? "font-extrabold text-[#ff4b26]" : "font-semibold text-[#7b5c45]"
            }`}
          >
            {tab}
            {activeTab === tab ? (
              <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#ff4b26]" />
            ) : null}
          </button>
        ))}
      </div>
    </div>
  )
}
