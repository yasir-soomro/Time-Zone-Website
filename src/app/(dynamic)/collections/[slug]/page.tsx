
// app/collections/[slug]/page.tsx
import React from "react"
import Link from "next/link"
import Image from "next/image"
import { All_products_ } from "@/lib/all_products"
import { products, Casio_products, Daneil_products, Santa_products } from "@/lib/product"
import { Product_Type } from "@/lib/all_products"

type Props = { params: { slug: string } }

export default function CollectionPage({ params }: Props) {
  const allProducts: Product_Type[] = [
    ...All_products_,
    ...products,
    ...Daneil_products,
    ...Santa_products,
    ...Casio_products,
    
  ]

  const collectionProducts = allProducts.filter(
    (p) => p.brandSlug === params.slug
  )

  if (!collectionProducts.length) {
    return <div className="py-20 text-center">No products found for {params.slug}</div>
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 capitalize">{params.slug.replace('-', ' ')}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collectionProducts.map((pr) => (
          <Link key={pr.slug} href={`/product/${pr.slug}`} className="block">
            <div className="border rounded-lg p-4 hover:shadow-lg transition">
              <div className="relative w-full aspect-[4/5] mb-3">
                <Image src={pr.image} alt={pr.title} fill className="object-contain" />
              </div>
              <p className="font-medium text-sm">{pr.title}</p>
              <p className="text-blue-600 font-bold mt-1">PKR {pr.price.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
