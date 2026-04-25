import type { Product } from "@/lib/jd-subsidy-data"

import { ProductCard } from "./product-card"

type ProductListProps = {
  products: Product[]
}

export function ProductList({ products }: ProductListProps) {
  return (
    <div className="space-y-2 px-2 pb-24 pt-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
