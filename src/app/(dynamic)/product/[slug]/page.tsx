

// import React from "react"
// import Image from "next/image"
// import { All_products_, Product_Type } from "@/lib/all_products"
// import { Casio_products, Daneil_products, products, Santa_products } from "@/lib/products"

// const Dynamic_Products = ({ params }: { params: { slug: string } }) => {
//   // ✅ Merge all products into one array
//   const allProducts: Product_Type[] = [
//     ...All_products_,
//     ...Daneil_products,
//     ...products,
//     ...Santa_products,
//     ...Casio_products,
//   ]

//   // ✅ Find product by slug
//   const product = allProducts.find((p) => p.slug === params.slug)

//   // ❌ If not found
//   if (!product) {
//     return (
//       <div className="my-10 text-center">
//         <h1 className="text-2xl font-bold">Product Not Found</h1>
//       </div>
//     )
//   }

//   return (
//     <div className="my-10 text-center px-4">
//       <h1 className="text-2xl font-bold mb-6">Product Details</h1>

//       <div className="max-w-md mx-auto border rounded-xl shadow p-6">
//         {/* Product Image */}
//         <div className="relative w-full aspect-[4/5] mb-4">
//           <Image
//             src={product.image}
//             alt={product.title}
//             fill
//             className="object-contain rounded-lg"
//             sizes="(max-width: 768px) 100vw, 400px"
//           />
//         </div>

//         {/* Product Info */}
//         <p className="text-xl font-semibold">{product.title}</p>
//         <p className="text-gray-600 mt-1">Brand: {product.name}</p>
//         <p className="text-blue-600 font-bold mt-2">PKR {product.price}</p>

//         {product.Button && (
//           <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
//             {product.Button}
//           </button>
//         )}
//       </div>
//     </div>
//   )
// }

// export default Dynamic_Products
import React from "react"
import Image from "next/image"
import Link from "next/link"
import { All_products_, Product_Type } from "@/lib/all_products"
import { Casio_products, Daneil_products, products, Santa_products } from "@/lib/product"

const Dynamic_Products = ({ params }: { params: { slug: string } }) => {
  // ✅ Merge all products into one array
  const allProducts: Product_Type[] = [
    ...All_products_,
    ...Daneil_products,
    ...products,
    ...Santa_products,
    ...Casio_products,
  ]

  // ✅ Find product by slug
  const product = allProducts.find((p) => p.slug === params.slug)

  // ❌ If not found
  if (!product) {
    return (
      <div className="my-10 text-center">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
      </div>
    )
  }

  // ✅ Related products (same brand, excluding current one)
  const relatedProducts = allProducts.filter(
    (p) => p.brand === product.brand && p.slug !== product.slug
  )

  return (
    <div className="my-10 px-4">
      {/* Product Details */}
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Product Details
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 border rounded-xl shadow-lg p-6">
        {/* Product Image */}
        <div className="relative w-full aspect-[4/5]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain rounded-lg"
            sizes="(max-width: 768px) 100vw, 500px"
            priority
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold">{product.title}</h2>
          <p className="text-gray-600 mt-2">Brand: {product.brand || product.name}</p>
          <p className="text-blue-600 font-bold text-xl md:text-2xl mt-4">
            PKR {product.price.toLocaleString()}
          </p>

          {product.Button && (
            <button className="mt-6 w-full md:w-1/2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              {product.Button}
            </button>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="max-w-6xl mx-auto mt-12">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
            Related Products
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <Link key={item.slug} href={`/product/${item.slug}?pr_prod_strat=e5_desc&pr_rec_id=da37a2ce8&pr_rec_pid=8181960147135&pr_ref_pid=8181960114367&pr_seq=uniform`}>
                <div className="border rounded-xl shadow p-4 hover:shadow-lg transition text-center">
                  <div className="relative w-full aspect-[4/5] mb-3">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain rounded-md"
                      sizes="(max-width: 768px) 100vw, 250px"
                    />
                  </div>
                  <p className="font-medium text-sm md:text-base">{item.title}</p>
                  <p className="text-blue-600 font-bold mt-1">
                    PKR {item.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dynamic_Products
