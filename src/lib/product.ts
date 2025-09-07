


// ==========================
// Interfaces
// ==========================
export interface Iproduct {
  image: string
  title: string
  name: string
  price: number
  Button?: string
  hoverImage?: string
  slug: string // ✅ always required
  brand: string // ✅ required
  category: string // ✅ required
  brandSlug: string // ✅ fixed typo
  gender? : string
}

export interface Ibrands {
  Brand_image: string
  Brand_Name: string
  Arrow?: React.ReactNode
  slug : string | string
}

// ==========================
// Daniel Klein - New Arrival
// ==========================
export const products: Iproduct[] = [
  {
    image: "/daneil-klein-watches/dkp-1.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 21600,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"
  },
  {
    image: "/daneil-klein-watches/DK.1-5.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 21999,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/skp-2.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v3",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/skp-3.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v4",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
  },
  {
    image: "/daneil-klein-watches/New_01.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/dkp-1.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 21600,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"
  },
  {
    image: "/daneil-klein-watches/DK.1-5.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 21999,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/skp-2.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v3",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/skp-3.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v4",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
  },
  {
    image: "/daneil-klein-watches/New_01.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/dkp-1.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 21600,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"
  },
  {
    image: "/daneil-klein-watches/DK.1-5.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 21999,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/skp-2.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v3",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/skp-3.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v4",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
  },
  {
    image: "/daneil-klein-watches/New_01.webp",
    title: "Daniel Klein Premium Wrist Watch for Women DK.1.13970-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-premium-dk1-13970-6-v5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
]

// ==========================
// Daniel Klein - Men
// ==========================
export const Daneil_products: Iproduct[] = [
  {
    image: "/daneil-klein-watches/daneil/dk-1.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25400,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-2.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25699,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-3.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-2",
    name: "TimeZone",
    price: 20099,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-4.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-6",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-5.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-5",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-1.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25400,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-2.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25699,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-3.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-2",
    name: "TimeZone",
    price: 20099,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-4.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-6",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-5.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-5",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
   {
    image: "/daneil-klein-watches/daneil/dk-1.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25400,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-2.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25699,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-3.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-2",
    name: "TimeZone",
    price: 20099,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-4.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-6",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-5.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-5",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-1.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25400,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v1",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-2.webp",
    title: "Daniel Klein Blue Dial Men Day & Date Watch DK.1.13668-3",
    name: "TimeZone",
    price: 25699,
    Button: "Add to Cart",
    slug: "daniel-klein-men-dk1-13668-3-v2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "women"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-3.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-2",
    name: "TimeZone",
    price: 20099,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-2",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-4.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-6",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-6",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
  {
    image: "/daneil-klein-watches/daneil/dk-5.webp",
    title: "Daniel Klein Chronograph Watch for Men DK.1.13841-5",
    name: "TimeZone",
    price: 20699,
    Button: "Add to Cart",
    slug: "daniel-klein-chronograph-dk1-13841-5",
    brand: "Daniel Klein",
    category: "Wrist Watch",
    brandSlug: "daniel-klein",
    gender : "men"

  },
]

// ==========================
// Santa Barbara Polo
// ==========================
export const Santa_products: Iproduct[] = [
  {
    image: "/santa-polo-watches/sb-1.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-7",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-7-v1",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "men"

  },
  {
    image: "/santa-polo-watches/sb-2.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-6",
    name: "TimeZone",
    price: 25699,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-6-v2",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "men"


  },
  {
    image: "/santa-polo-watches/New_01.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-5",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-5-v3",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "men"

  },
  {
    image: "/santa-polo-watches/sb-4.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-4",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-4-v4",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "women"

  },
  {
    image: "/santa-polo-watches/sb-5.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-3",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-3-v5",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "women"

  },
  {
    image: "/santa-polo-watches/sb-1.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-7",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-7-v1",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "men"

  },
  {
    image: "/santa-polo-watches/sb-2.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-6",
    name: "TimeZone",
    price: 25699,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-6-v2",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "men"


  },
  {
    image: "/santa-polo-watches/New_01.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-5",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-5-v3",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "men"

  },
  {
    image: "/santa-polo-watches/sb-4.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-4",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-4-v4",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "women"

  },
  {
    image: "/santa-polo-watches/sb-5.webp",
    title: "Santa Barbara Polo Wrist Watch for Women SB.4.10015-3",
    name: "TimeZone",
    price: 34700,
    Button: "Add to Cart",
    slug: "santa-barbara-polo-sb4-10015-3-v5",
    brand: "Santa Barbara",
    category: "Wrist Watch",
    brandSlug: "santa-barbara-polo",
    gender : "women"

  },
]

// ==========================
// Casio
// ==========================
export const Casio_products: Iproduct[] = [
  {
    image: "/casio-watches/casio-1.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v1",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-2.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v2",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-3.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v3",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-4.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 45300,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v4",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-5.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v5",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "men"

  },
  {
    image: "/casio-watches/casio-1.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v1",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-2.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v2",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-3.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v3",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-4.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 45300,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v4",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "women"

  },
  {
    image: "/casio-watches/casio-5.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-era-110d-2avdf-v5",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
    gender : "men"

  },
]



export const men_watches :Iproduct[] = [
      {
    image: "/casio-watches/casio-5.webp",
    title: "Casio Wrist Watch for Men ERA-110D-2AVDF Ge",
    name: "TimeZone",
    price: 43500,
    Button: "Add to Cart",
    slug: "casio-men-era-110d-2avdf-v5",
    brand: "Casio",
    category: "Wrist Watch",
    brandSlug: "casio",
  },

]