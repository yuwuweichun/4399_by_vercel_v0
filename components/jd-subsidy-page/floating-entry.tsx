export function FloatingEntry() {
  return (
    <div className="pointer-events-none fixed bottom-21 left-1/2 z-20 w-full max-w-md -translate-x-1/2 px-3">
      <button className="pointer-events-auto ml-auto flex h-14 w-14 flex-col items-center justify-center rounded-full border border-white/70 bg-gradient-to-b from-[#ffcf45] to-[#ff4b26] text-xs leading-tight text-white shadow-lg shadow-orange-500/30 transition-transform active:scale-95">
        <span>点我寻宝</span>
        <span className="font-bold">最高50</span>
      </button>
    </div>
  )
}
