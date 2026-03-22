'use client'

import { useState } from 'react'
import { useProducts } from '@/hooks/use-products'
import SearchInput from '@/components/data/search-input'
import { TableSkeleton } from '@/components/shared/loading-skeleton'
import { Package } from 'lucide-react'

function ProductRow({ product }) {
  return (
    <div className="flex items-center gap-4 py-4 px-5 bg-white rounded-xl border border-gray-200 hover:border-blue-200 transition-colors">
      {/* Image placeholder */}
      <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
        <Package size={22} className="text-gray-300" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-sm font-semibold text-gray-900">{product.maName}</h3>
          <span className="text-xs text-gray-400 font-mono">{product.maId}</span>
        </div>
        {product.maDescription && (
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{product.maDescription}</p>
        )}
        {product.maCategories?.length > 0 && (
          <div className="flex gap-1 mt-1.5 flex-wrap">
            {product.maCategories.map((c) => (
              <span key={c.catId} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                {c.catName}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const { data: products, isLoading, error } = useProducts({ search })

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Products</h1>
          <p className="mt-1 text-sm text-gray-500">Browse the product catalog</p>
        </div>
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Search products..." />

      {isLoading ? (
        <TableSkeleton rows={5} cols={1} />
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Failed to load products: {error.message}
        </div>
      ) : (
        <div className="space-y-3">
          {(products ?? []).map((p) => (
            <ProductRow key={p.maId} product={p} />
          ))}
          {products?.length === 0 && (
            <div className="text-center text-sm text-gray-400 py-10">No products found</div>
          )}
        </div>
      )}
    </div>
  )
}
