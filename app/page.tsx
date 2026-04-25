"use client"

import { useState } from "react"
import { BottomNav } from "@/components/jd-subsidy-page/bottom-nav"
import { FloatingEntry } from "@/components/jd-subsidy-page/floating-entry"
import { PageHeader } from "@/components/jd-subsidy-page/page-header"
import { ProductList } from "@/components/jd-subsidy-page/product-list"
import { PromoPanels } from "@/components/jd-subsidy-page/promo-panels"
import { TabStrip } from "@/components/jd-subsidy-page/tab-strip"
import { SEARCH_TEXT, bottomNavItems, categories, products, tabs } from "@/lib/jd-subsidy-data"

export default function EcommercePage() {
  const [activeTab, setActiveTab] = useState("推荐")

  return (
    <div className="min-h-screen bg-[#f5f5f5] max-w-md mx-auto">
      <PageHeader categories={categories} searchText={SEARCH_TEXT} />
      <PromoPanels />
      <TabStrip activeTab={activeTab} tabs={tabs} onTabChange={setActiveTab} />
      <ProductList products={products} />
      <FloatingEntry />
      <BottomNav items={bottomNavItems} />
    </div>
  )
}
