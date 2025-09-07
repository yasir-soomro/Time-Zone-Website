
import React from "react"
import { All_products_, Product_Type } from "@/lib/all_products"
import Link from "next/link"
import Image from "next/image"
// import Sort from "@/components/Sort"

const All_Products = () => {
  const total_products: number = All_products_.length

  return (
    <div className="my-10">
      <h1 className="my-5 text-center text-2xl font-bold">All Products</h1>

      <div className="flex justify-around py-10">
        <h1 className="font-semibold">Filters</h1>
        <div className="flex gap-10">
          <h1>
            {/* <Sort /> */}
          </h1>
          <h1>Stock Available: {total_products}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto  flex flex-col gap-10 px-4 md:flex-row md:flex-wrap">
        {All_products_.map((item: Product_Type) => (
          <Link
            key={item.slug}
            href={`/product/${item.slug}`} // ✅ use slug
            className="flex flex-col max-w-xs border px-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="p-4">
              <Image
                src={item.image}
                alt={item.name}
                width={200}
                height={200}
                className="object-contain"
              />
            </div>

            <div className="py-2 px-2 space-y-2 text-center">
              <p className="hover:underline">{item.title}</p>
              <h2 className="text-gray-600">{item.name}</h2>

              {item.Button && (
                <button className="border border-slate-500 py-1 px-2 shadow rounded-lg">
                  {item.Button}
                </button>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default All_Products
