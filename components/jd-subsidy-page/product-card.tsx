import type { CSSProperties } from "react"
import type { Product } from "@/lib/jd-subsidy-data"

type ProductCardProps = {
  product: Product
}

function ProductVisual({ product }: ProductCardProps) {
  const commonStyle = {
    "--accent-from": product.imageAccentFrom,
    "--accent-to": product.imageAccentTo,
  } as CSSProperties

  if (product.imageVariant === "oil") {
    return (
      <div className="product-visual product-visual-oil" style={commonStyle}>
        <div className="oil-cap" />
        <div className="oil-handle" />
        <div className="oil-bottle">
          <div className="oil-label">{product.imageLabel}</div>
        </div>
      </div>
    )
  }

  if (product.imageVariant === "diaper") {
    return (
      <div className="product-visual product-visual-diaper" style={commonStyle}>
        <div className="diaper-pack">
          <div className="diaper-brand">Babycare</div>
          <div className="diaper-cloud">{product.imageLabel}</div>
        </div>
      </div>
    )
  }

  if (product.imageVariant === "chair") {
    return (
      <div className="product-visual product-visual-chair" style={commonStyle}>
        <div className="chair-back" />
        <div className="chair-seat" />
        <div className="chair-leg chair-leg-left" />
        <div className="chair-leg chair-leg-right" />
      </div>
    )
  }

  if (product.imageVariant === "toothpaste") {
    return (
      <div className="product-visual product-visual-toothpaste" style={commonStyle}>
        <div className="toothpaste-box toothpaste-box-back">{product.imageLabel}</div>
        <div className="toothpaste-box toothpaste-box-front">清新护龈</div>
        <div className="toothpaste-cup" />
      </div>
    )
  }

  if (product.imageVariant === "fridge") {
    return (
      <div className="product-visual product-visual-fridge" style={commonStyle}>
        <div className="fridge-body">
          <div className="fridge-line" />
          <div className="fridge-brand">{product.imageLabel}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-visual product-visual-rice" style={commonStyle}>
      <div className="rice-bag">
        <div className="rice-seal" />
        <div className="rice-label">{product.imageLabel}</div>
        <div className="rice-grain" />
      </div>
    </div>
  )
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-lg bg-white p-2 shadow-sm">
      <div className="flex gap-2.5">
        <div className="relative h-36 w-[34%] min-w-[104px] max-w-36 flex-shrink-0 overflow-hidden rounded-md bg-[#f7f7f7] min-[390px]:w-[36%]">
          <div
            className="flex h-full w-full flex-col items-center justify-center px-3 text-center"
            style={{
              background: `linear-gradient(160deg, ${product.imageAccentFrom}, #ffffff 48%, ${product.imageAccentTo})`,
            }}
          >
            <ProductVisual product={product} />
          </div>
          {product.countdown && !product.coupon ? (
            <div className="absolute inset-x-0 bottom-0 bg-[#ff4b26] py-1 text-center text-xs font-bold text-white">
              {product.countdown}
            </div>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="mb-1 flex items-start gap-1">
              {product.tags.slice(0, 1).map((tag) => (
                <span key={tag} className="mt-0.5 flex-shrink-0 rounded-sm bg-[#ff4444] px-1 text-xs font-bold leading-4 text-white">
                  {tag}
                </span>
              ))}
              <h3 className="line-clamp-2 text-[15px] font-bold leading-5 text-[#222]">{product.title}</h3>
            </div>

            <div className="mb-1 flex flex-wrap items-center gap-1">
              {product.tags.slice(1, 4).map((tag) => (
                <span key={tag} className="rounded-sm bg-[#eaf8ed] px-1 text-xs leading-4 text-[#2ea95c]">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
              {product.features.map((feature, index) => (
                <span
                  key={`${product.id}-${feature}`}
                  className={index === 0 ? "rounded-sm bg-[#edf8ee] px-1 text-xs text-[#26964d]" : "text-xs text-gray-500"}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 flex min-h-14 items-end justify-between rounded-md bg-[#fff3f1] px-1.5 py-1">
            <div className="min-w-0">
              {product.subsidyAmount ? (
                <div className="mb-0.5 flex flex-wrap items-center gap-x-1">
                  <span className="text-xs font-semibold text-[#ff4444]">↓已补{product.subsidyAmount}元</span>
                  <span className="text-xs text-gray-400 line-through">¥{product.originalPrice}</span>
                </div>
              ) : null}
              <div className="flex flex-wrap items-baseline gap-x-1">
                <span className="text-xs font-bold text-[#ff4444]">¥</span>
                <span className="text-xl font-extrabold leading-none text-[#ff4444] min-[375px]:text-2xl">
                  {product.subsidyPrice}
                </span>
                <span className="text-xs text-[#ff6a4d]">{product.label}</span>
              </div>
            </div>
            {product.coupon ? (
              <div className="mx-1 flex w-11 flex-shrink-0 flex-col overflow-hidden rounded-md border-2 border-[#ff4444] bg-white text-center shadow-sm min-[375px]:w-[52px]">
                <div className="px-1 py-1 text-[#ff4444]">
                  <span className="text-xl font-extrabold leading-none">{product.coupon}</span>
                  <span className="text-xs font-bold">元</span>
                </div>
                {product.countdown ? (
                  <div className="bg-[#ff4444] px-0.5 py-0.5 text-[10px] font-bold leading-3 text-white">
                    {product.countdown}
                  </div>
                ) : null}
              </div>
            ) : null}
            <button className="ml-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#ff7a35] to-[#ff3f31] text-lg font-extrabold text-white shadow-sm transition-transform active:scale-95 min-[375px]:h-11 min-[375px]:w-11 min-[375px]:text-xl">
              抢
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
