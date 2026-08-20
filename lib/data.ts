export type StockProduct = {
  slug: string
  name: string
  image: string
  category: "Ready Made Garments Stock" | "Apparel Overstock" | "Surplus Clothing" | "Export Leftover"
  description: string
  quantity: string
  moq: string
  price: string
  composition: string
}

export const stockCategories = [
  "Ready Made Garments Stock",
  "Apparel Overstock",
  "Surplus Clothing",
  "Export Leftover",
] as const

export const stockProducts: StockProduct[] = [
  {
    slug: "cotton-crew-tshirts",
    name: "Cotton Crew-Neck T-Shirts",
    image: "/images/products/tshirts.png",
    category: "Ready Made Garments Stock",
    description:
      "Export-quality 100% combed cotton crew-neck tees in assorted solids. Cancelled-order stock lot ready for immediate shipment.",
    quantity: "48,000 pcs",
    moq: "5,000 pcs",
    price: "$1.85 / pc",
    composition: "180 GSM · 100% Combed Cotton",
  },
  {
    slug: "denim-jeans-lot",
    name: "Men's Denim Jeans",
    image: "/images/products/denim.png",
    category: "Apparel Overstock",
    description:
      "Mid-wash 5-pocket denim jeans, straight and slim fits. Surplus from a European retail program with full size runs.",
    quantity: "22,500 pcs",
    moq: "2,000 pcs",
    price: "$6.40 / pc",
    composition: "12 oz · 98% Cotton / 2% Elastane",
  },
  {
    slug: "pique-polo-shirts",
    name: "Pique Polo Shirts",
    image: "/images/products/polos.png",
    category: "Ready Made Garments Stock",
    description:
      "Classic pique polo shirts with rib collar and cuffs in assorted corporate colours. Overrun stock, tagged and packed.",
    quantity: "31,000 pcs",
    moq: "3,000 pcs",
    price: "$2.95 / pc",
    composition: "220 GSM · 100% Cotton Pique",
  },
  {
    slug: "fleece-hoodies",
    name: "Fleece Pullover Hoodies",
    image: "/images/products/hoodies.png",
    category: "Export Leftover",
    description:
      "Brushed-back fleece hoodies with kangaroo pocket. Export leftover from a North American order, mixed sizes S–XXL.",
    quantity: "18,700 pcs",
    moq: "2,500 pcs",
    price: "$4.20 / pc",
    composition: "320 GSM · 80% Cotton / 20% Poly",
  },
  {
    slug: "kids-apparel-mix",
    name: "Kids' Apparel Assortment",
    image: "/images/products/kidswear.png",
    category: "Surplus Clothing",
    description:
      "Assorted kids' tees, rompers and sets in bright prints. Surplus clothing lot, pre-sorted by age group.",
    quantity: "40,000 pcs",
    moq: "4,000 pcs",
    price: "$1.35 / pc",
    composition: "Assorted · 100% Cotton",
  },
  {
    slug: "performance-activewear",
    name: "Performance Activewear",
    image: "/images/products/activewear.png",
    category: "Apparel Overstock",
    description:
      "Moisture-wicking leggings and performance tops. Overstock from an activewear brand program, first-quality goods.",
    quantity: "15,200 pcs",
    moq: "2,000 pcs",
    price: "$3.80 / pc",
    composition: "88% Poly / 12% Spandex",
  },
  {
    slug: "knit-sweaters",
    name: "Knitted Sweaters",
    image: "/images/products/knitwear.png",
    category: "Export Leftover",
    description:
      "Fine-gauge knitted crew and cardigan sweaters in seasonal earth tones. Export leftover, individually poly-bagged.",
    quantity: "12,800 pcs",
    moq: "1,500 pcs",
    price: "$5.10 / pc",
    composition: "Acrylic / Cotton Blend",
  },
  {
    slug: "outerwear-jackets",
    name: "Padded & Shell Jackets",
    image: "/images/products/outerwear.png",
    category: "Surplus Clothing",
    description:
      "Lightweight padded jackets and shell windbreakers. Surplus outerwear with full trims and packaging intact.",
    quantity: "9,400 pcs",
    moq: "1,000 pcs",
    price: "$8.75 / pc",
    composition: "100% Polyester Shell",
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  country: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Kaizen sourced a full stock lot for our winter program in under three weeks. The quality inspection reports were detailed and every carton matched spec on arrival.",
    name: "Michael Reeves",
    role: "Sourcing Director",
    country: "United States",
  },
  {
    quote:
      "Reliable communication and transparent pricing. Their factory access saved us close to 18% versus our previous buying agent in the region.",
    name: "Sofia Lindqvist",
    role: "Head of Procurement",
    country: "Sweden",
  },
  {
    quote:
      "We started with a trial overstock order and now run our fresh production through Kaizen. Their QC team is genuinely thorough.",
    name: "Khalid Al-Mansoori",
    role: "Retail Buyer",
    country: "United Arab Emirates",
  },
]

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readingTime: string
  image: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "sourcing-rmg-stock-bangladesh",
    title: "A Buyer's Guide to Sourcing RMG Stock Lots in Bangladesh",
    excerpt:
      "How to evaluate ready made garments stock, verify quality, and negotiate bulk pricing when buying overstock from Bangladeshi factories.",
    category: "Sourcing",
    date: "August 12, 2026",
    readingTime: "7 min read",
    image: "/images/products/tshirts.png",
  },
  {
    slug: "stock-lots-vs-fresh-production",
    title: "Stock Lots vs. Fresh Production: Which Is Right for Your Brand?",
    excerpt:
      "Overstock garments offer speed and price; fresh orders offer control. We break down the trade-offs for wholesale and retail buyers.",
    category: "Strategy",
    date: "July 29, 2026",
    readingTime: "6 min read",
    image: "/images/gallery/sewing-line.png",
  },
  {
    slug: "quality-control-checklist",
    title: "The 12-Point Quality Control Checklist We Use on Every Order",
    excerpt:
      "From fabric GSM to carton drop tests, here is the inspection process that protects our buyers from costly surprises.",
    category: "Quality",
    date: "July 15, 2026",
    readingTime: "8 min read",
    image: "/images/qc-inspection.png",
  },
  {
    slug: "bangladesh-apparel-export-outlook",
    title: "Bangladesh Apparel Export Outlook: Trends for Global Buyers",
    excerpt:
      "Capacity, compliance and lead times — what international buyers should know about sourcing from the world's second-largest apparel exporter.",
    category: "Industry",
    date: "June 30, 2026",
    readingTime: "5 min read",
    image: "/images/container-loading.jpg",
  },
  {
    slug: "reducing-lead-times",
    title: "5 Practical Ways to Reduce Your Apparel Lead Times",
    excerpt:
      "Sampling bottlenecks, fabric booking and shipment consolidation — practical levers that shave weeks off your production calendar.",
    category: "Operations",
    date: "June 18, 2026",
    readingTime: "6 min read",
    image: "/images/gallery/cutting.png",
  },
  {
    slug: "sustainable-surplus-sourcing",
    title: "Turning Surplus Clothing Into a Sustainable Advantage",
    excerpt:
      "Buying surplus and export leftover stock keeps garments out of landfill and gives your margins room to breathe. Here's how to do it well.",
    category: "Sustainability",
    date: "June 04, 2026",
    readingTime: "5 min read",
    image: "/images/products/knitwear.png",
  },
]
