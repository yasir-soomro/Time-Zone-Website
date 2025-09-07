
"use client"
import { useState } from "react"
import { All_products_ } from "@/lib/all_products"
import Image from "next/image"

export default function Sort() {
  const [sortType, setSortType] = useState("price-asc")

  const sortedProducts = [ ...All_products_].sort((a, b) => {
    if (sortType === "price-asc") return a.price - b.price
    if (sortType === "price-desc") return b.price - a.price
    if (sortType === "title-asc") return a.title.localeCompare(b.title)
    if (sortType === "title-desc") return b.title.localeCompare(a.title)
    return 0
  })

  return (
    <div className="p-6">
      {/* Sorting Dropdown */}
      <div className="mb-6 flex justify-end">
        <select
          className="border p-2 rounded"
          onChange={(e) => setSortType(e.target.value)}
          value={sortType}
        >
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="title-asc">Title: A → Z</option>
          <option value="title-desc">Title: Z → A</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {sortedProducts.map((p) => (
          <div
            key={p.title}
            className="border rounded-xl shadow p-4 hover:shadow-lg transition"
          >
            <Image
              src={p.image}
              alt={p.title}
              width={300}
              height={300}
              className="w-full h-40 object-contain mb-3"
            />
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-blue-600 font-bold">PKR {p.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
