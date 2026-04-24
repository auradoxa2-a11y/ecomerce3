import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Eye,
  Globe,
  Heart,
  Mail,
  MapPin,
  Minus,
  Moon,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Undo2,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const gallery = [
  "/images/img8.webp",
  "/images/img61.webp",
  "/images/img35.webp",
  "/images/img21.webp",
  "/images/img4.webp",
  "/images/img5.webp",
  "/images/img29.webp",
  "/images/img58.webp",
];

const sizes = [
  ["6.5", false],
  ["7", false],
  ["7.5", true],
  ["8", false],
  ["8.5", true],
  ["9", true],
  ["9.5", false],
  ["10", true],
  ["10.5", false],
  ["11", true],
  ["11.5", false],
  ["12", false],
] as const;

const bundles = [
  {
    title: "Nike SB Zoom Blazer Mid Electric",
    category: "Men's Sneakers",
    price: "$150",
    image: "/collections/nike-shoes-1.jpg",
  },
  {
    title: "Slim Lyocell Trousers",
    category: "Men's Trousers",
    price: "$50",
    image: "/products/slim-lyocell-trousers.jpg",
  },
];

const reviews = [
  {
    title: "Comfortable relaxed fit",
    body: "The most stylish and funky slippers I've ever owned! Much admired by friends and family.",
    author: "runMiles",
    time: "13 hours ago",
    helpful: 2,
    media: ["/images/img61.webp", "/images/img21.webp"],
  },
  {
    title: "Top Choice Shoes!",
    body: "I've done a review but I don't mind gloating about your product. The pair I have now are my 3rd and love the comfort, design and now the new white sole.",
    author: "Sam",
    time: "5 days ago",
    helpful: 1,
    media: ["/images/img8.webp", "/images/img32.webp", "/images/img61.webp"],
  },
  {
    title: "Amazing",
    body: "Very good and extremely comfortable. Often the back of the slipper tends to pull apart sooner than you would think for such an expensive product.",
    author: "CaseyPA",
    time: "1 week ago",
    helpful: 0,
    media: [],
  },
  {
    title: "Comfortable",
    body: "Comfortable, took a week or two to wear in.",
    author: "mrX",
    time: "3 month ago",
    helpful: 0,
    media: [],
    fourStars: true,
  },
];

const completeLook = [
  "/products/slim-lyocell-trousers.jpg",
  "/products/camo-blend-jacket.jpg",
  "/products/cotton-tshirt.jpg",
];

const related = [
  {
    title: "Nike SB Zoom Blazer Mid Electric",
    category: "Men's Shoes",
    price: "$150",
    image: "/collections/nike-shoes-1.jpg",
    trending: true,
    reviews: "(2)",
  },
  {
    title: "Embroidered Hoodie",
    category: "Men's Sweaters",
    price: "$69",
    image: "/products/embroidered-hoodie.jpg",
    reviews: "(234)",
  },
  {
    title: "Mahabis Max Solo",
    category: "Men's Shoes",
    price: "$39",
    image: "/images/img5.webp",
    reviews: "(6)",
  },
  {
    title: "Nike Air Dunk Low SE",
    category: "Men's Shoes",
    price: "$40",
    image: "/images/img3.webp",
    reviews: "(99)",
  },
];

const footerColumns = [
  {
    title: "Help",
    links: ["Help Center", "FAQs", "Subscription", "Order Status", "Returns & Exchanges", "Contact Us"],
  },
  {
    title: "Resources",
    links: ["Gift Cards", "Find a Store", "Membership"],
  },
  {
    title: "Company",
    links: ["Newsroom", "New features", "Careers", "Investors", "Purpose"],
  },
];

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-[#6b778c]" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1" fill="#6b778c" stroke="none" />
    </svg>
  );
}

function YoutubeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="3" stroke="#6b778c" strokeWidth="1.8" />
      <path d="M10 9.5 15 12l-5 2.5Z" fill="#6b778c" />
    </svg>
  );
}

function StarRow({ count = 5, four = false }: { count?: number; four?: boolean }) {
  const filled = four ? 4 : count;

  return (
    <div className="flex items-center gap-[2px] text-[#182640]">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`h-4 w-4 stroke-current ${i < filled ? "fill-current" : ""}`} />
      ))}
    </div>
  );
}

function formatProductId(id: string) {
  return id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function Page({ params }: { params: { id: string } }) {
  const productName = formatProductId(params.id);

  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1660px] px-10 pb-24 pt-4">
        <header className="flex h-[92px] items-start justify-between px-4">
          <div className="flex w-[140px] items-start gap-1 pt-2">
            <ChevronDown className="mt-2 h-5 w-5 stroke-[1.8]" />
            <CircleDot className="-mt-1 h-5 w-5 fill-[#5c64ff] text-[#5c64ff]" />
          </div>

          <nav className="flex items-center gap-[54px] pt-3 text-[16px] font-normal">
            {navItems.map((item) => (
              <Link key={item} href="/" className="text-[#0f1d3b]">
                {item}
              </Link>
            ))}
          </nav>

          <div className="flex w-[160px] items-center justify-end gap-7 pt-2 text-[#0f1d3b]">
            <Search className="h-5 w-5 stroke-[1.9]" />
            <div className="relative">
              <Heart className="h-5 w-5 stroke-[1.9]" />
              <span className="absolute -right-3 -top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#121d34] px-1 text-[11px] font-medium text-white">
                2
              </span>
            </div>
            <div className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.9]" />
              <span className="absolute -right-3 -top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#121d34] px-1 text-[11px] font-medium text-white">
                3
              </span>
            </div>
            <Image
              src="/images/img10.webp"
              alt="Profile"
              width={38}
              height={38}
              className="h-[38px] w-[38px] rounded-full object-cover"
            />
          </div>
        </header>

        <main className="px-0 pt-[18px]">
          <div className="grid grid-cols-[94px_600px_1fr] gap-[22px]">
            <div>
              <div className="mb-8 flex items-center gap-4 text-[18px] text-[#71809a]">
                <Link href="/listing-grid" className="text-[#102749]">
                  Men
                </Link>
                <span>/</span>
                <Link href="/listing-grid">Shop</Link>
                <span>/</span>
                <span className="font-semibold text-[#102749]">{productName}</span>
              </div>

              <div className="space-y-[12px]">
                {gallery.map((image, index) => (
                  <button
                    key={image}
                    className={`relative h-[92px] w-[92px] overflow-hidden rounded-[12px] ${
                      index === 0 ? "ring-2 ring-[#748297]" : ""
                    }`}
                  >
                    <Image src={image} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="relative overflow-hidden rounded-[16px]">
                <Image src="/images/img21.webp" alt={productName} width={600} height={680} className="h-[980px] w-full object-cover" />
                <button className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white px-4 py-3 text-[16px] font-medium text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                  <ShoppingBag className="h-4 w-4 stroke-[2]" />
                  Complete the look
                  <ChevronDown className="h-4 w-4 stroke-[2]" />
                </button>
                <div className="absolute bottom-4 right-4 flex gap-3">
                  <button className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                    <ChevronLeft className="h-5 w-5 stroke-[2]" />
                  </button>
                  <button className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                    <ChevronRight className="h-5 w-5 stroke-[2]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="pl-6">
              <p className="text-[18px] text-[#71809a]">Men&apos;s Footwear</p>
              <h1 className="mt-2 text-[38px] font-semibold tracking-[-0.04em] text-[#102749]">{productName}</h1>
              <p className="mt-2 text-[20px] font-semibold text-[#102749]">$40</p>

              <div className="mt-8 flex items-center gap-3">
                <StarRow />
                <span className="text-[16px] text-[#4d5b75]">(99)</span>
              </div>
              <p className="mt-2 text-[15px] text-[#7d889b]">Includes reviewers who received this item for free</p>

              <div className="mt-8">
                <h2 className="text-[18px] font-semibold text-[#102749]">Color</h2>
                <div className="mt-4 flex gap-3">
                  <button className="h-9 w-9 rounded-[10px] bg-[#1d2a42]" />
                  <button className="h-9 w-9 rounded-[10px] border border-[#e1e6ee] bg-white" />
                  <button className="h-11 w-11 rounded-[12px] border-[3px] border-[#102749] bg-[#eff2f6]" />
                </div>
                <p className="mt-3 text-[16px] text-[#71809a]">Light Grey</p>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-[14px] bg-[#f4f6fa] px-5 py-4 text-[16px] text-[#4d5b75]">
                <Eye className="h-4 w-4 stroke-[2]" />
                <span>Popular - 25 people are looking at this now</span>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-semibold text-[#102749]">Size</h2>
                  <button className="flex items-center gap-2 text-[16px] text-[#71809a]">
                    <Tag className="h-4 w-4 stroke-[2]" />
                    Size guide
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-3">
                  {sizes.map(([size, disabled]) => (
                    <button
                      key={size}
                      className={`relative h-[44px] rounded-[12px] border text-[16px] ${
                        disabled ? "border-[#eceff4] text-[#c5cbd6]" : "border-[#dbe2ea] text-[#102749]"
                      }`}
                    >
                      {size}
                      {disabled ? <span className="absolute inset-0 bg-[linear-gradient(to_top_right,transparent_calc(50%-1px),#e9edf3,transparent_calc(50%+1px))]" /> : null}
                    </button>
                  ))}
                </div>

                <p className="mt-4 text-[16px] text-[#ff7a1a]">◌ Low in stock</p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-[54px] w-[84px] items-center justify-between rounded-[14px] border border-[#dbe2ea] px-5">
                  <span className="text-[18px] text-[#102749]">1</span>
                  <ChevronDown className="h-4 w-4 -rotate-90 stroke-[2]" />
                </div>
                <button className="flex h-[54px] flex-1 items-center justify-center rounded-[14px] bg-[#111c33] text-[18px] font-semibold text-white">
                  Add to cart
                </button>
                <button className="flex h-[54px] w-[58px] items-center justify-center rounded-[14px] border border-[#dbe2ea] text-[#102749]">
                  <Heart className="h-5 w-5 stroke-[1.9]" />
                </button>
              </div>

              <div className="mt-8 text-center text-[16px] text-[#71809a]">
                4 interest-free payments of $10 with <span className="font-semibold text-[#102749]">Klarna.</span>
                <div className="mt-1">
                  <Link href="/" className="border-b border-[#71809a] pb-[1px]">
                    Learn more
                  </Link>
                </div>
              </div>

              <div className="mt-10">
                <h2 className="text-[18px] font-semibold text-[#102749]">Shipping</h2>
                <p className="mt-2 text-[16px] text-[#71809a]">You&apos;ll see our shipping options at checkout.</p>
                <div className="mt-8 space-y-5 text-[16px] text-[#102749]">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 stroke-[1.9]" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Undo2 className="h-5 w-5 stroke-[1.9]" />
                    <span>30 days return</span>
                  </div>
                </div>
              </div>

              {["Description", "Size and Fit", "Shipping and Returns"].map((item) => (
                <div key={item} className="mt-10 flex items-center justify-between border-b border-[#e6ebf1] pb-6">
                  <h3 className="text-[18px] font-semibold text-[#102749]">{item}</h3>
                  <ChevronDown className="h-5 w-5 stroke-[2]" />
                </div>
              ))}

              <div className="mt-10">
                <h2 className="text-[18px] font-semibold text-[#102749]">Goes well with...</h2>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {bundles.map((item, index) => (
                    <article key={item.title}>
                      <div className="relative h-[290px] overflow-hidden rounded-[16px] bg-[#f5f6f9]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                        <button className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                          <Heart className="h-4 w-4 stroke-[1.9]" />
                        </button>
                        <button className={`absolute bottom-4 ${index === 0 ? "left-4" : "right-4"} flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]`}>
                          {index === 0 ? <ChevronLeft className="h-5 w-5 stroke-[2]" /> : <ChevronRight className="h-5 w-5 stroke-[2]" />}
                        </button>
                      </div>
                      <h3 className="mt-4 text-[18px] font-medium tracking-[-0.02em] text-[#102749]">{item.title}</h3>
                      <p className="mt-2 text-[16px] text-[#71809a]">{item.category}</p>
                      <p className="mt-2 text-[16px] font-semibold text-[#102749]">{item.price}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="mt-[120px] border-t border-[#e7ebf0] pt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-[22px] font-semibold text-[#102749]">Reviews</h2>
              <div className="flex items-center gap-5 text-[16px] text-[#71809a]">
                <span>4 of 12 reviews</span>
                <span>|</span>
                <button className="flex items-center gap-2">
                  Sort By: <span className="text-[#102749]">Newest</span> <ChevronDown className="h-4 w-4 stroke-[2]" />
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-[520px_minmax(0,1fr)] gap-[92px]">
              <aside>
                <div className="flex items-start gap-8">
                  <div>
                    <div className="flex items-start gap-4">
                      <span className="text-[68px] font-semibold leading-none text-[#102749]">4.7</span>
                      <div className="pt-3">
                        <StarRow />
                        <div className="mt-2 flex items-center gap-3 text-[16px] text-[#71809a]">
                          <span>12 reviews</span>
                          <span className="rounded-full bg-[#dff4e7] px-3 py-1 text-[14px] font-medium text-[#1c7c4f]">Verified by Shop</span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-[16px] text-[#71809a]">10 out of 12 (92%) reviewers recommend this product</p>
                  </div>
                </div>

                <div className="mt-14">
                  <h3 className="text-[18px] font-semibold text-[#102749]">Rating snapshot</h3>
                  <div className="mt-6 space-y-4">
                    {[["5 stars", 10], ["4 stars", 1], ["3 stars", 1], ["2 stars", 0], ["1 star", 0]].map(([label, value]) => (
                      <div key={String(label)} className="grid grid-cols-[64px_1fr_30px] items-center gap-4 text-[16px] text-[#71809a]">
                        <span>{label}</span>
                        <div className="h-[8px] rounded-full bg-[#eceff4]">
                          <div className="h-full rounded-full bg-[#d5dbe4]" style={{ width: `${Number(value) * 10}%` }} />
                        </div>
                        <span className="text-right text-[#102749]">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-14 border-t border-[#e7ebf0] pt-10">
                  <h3 className="text-[18px] font-semibold text-[#102749]">Filter by star rating</h3>
                  <div className="mt-6 grid grid-cols-5 gap-3">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} className="rounded-[14px] border border-[#dbe2ea] py-4 text-center text-[#102749]">
                        <div className="text-[18px]">{n}</div>
                        <Star className="mx-auto mt-2 h-5 w-5 stroke-[1.8]" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-14 border-t border-[#e7ebf0] pt-10">
                  <h3 className="text-[18px] font-semibold text-[#102749]">Customer rating</h3>
                  <div className="mt-8 space-y-10">
                    {[
                      ["Quality", "Runs tight", "Runs loose"],
                      ["Fit", "Runs small", "Runs tight"],
                      ["Comfort", "Uncomfortable", "Very comfortable"],
                    ].map(([title, left, right]) => (
                      <div key={title}>
                        <div className="flex items-center gap-3 text-[18px] font-medium text-[#102749]">
                          <Minus className="h-5 w-5 stroke-[2]" />
                          <span>{title}</span>
                        </div>
                        <div className="mt-4 h-[6px] rounded-full bg-[#eceff4]" />
                        <div className="mt-3 flex justify-between text-[16px] text-[#71809a]">
                          <span>{left}</span>
                          <span>{right}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              <div>
                {reviews.map((review, index) => (
                  <article key={review.title} className={`${index === 0 ? "" : "mt-12 border-t border-[#e7ebf0] pt-10"}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <StarRow four={review.fourStars} />
                          <span className="text-[16px] text-[#71809a]">Highly recommended</span>
                        </div>
                        <h3 className="mt-4 text-[32px] font-semibold tracking-[-0.04em] text-[#102749]">{review.title}</h3>
                      </div>
                      <span className="text-[16px] text-[#71809a]">{review.time}</span>
                    </div>

                    {review.media.length ? (
                      <div className="mt-6 flex gap-3">
                        {review.media.map((image) => (
                          <div key={image} className="relative h-[96px] w-[96px] overflow-hidden rounded-[12px]">
                            <Image src={image} alt="" fill className="object-cover" />
                          </div>
                        ))}
                      </div>
                    ) : null}

                    <p className="mt-6 max-w-[840px] text-[20px] leading-[1.65] text-[#23314d]">{review.body}</p>

                    <div className="mt-8 flex items-center gap-3 text-[18px] text-[#102749]">
                      <span className="font-semibold">{review.author}</span>
                      <span className="text-[#71809a]">—</span>
                      <span className="text-[#71809a]">Verified customer</span>
                    </div>

                    <div className="mt-8 flex items-center justify-end gap-4 text-[16px] text-[#71809a]">
                      <span>Helpful?</span>
                      <span>👍 ({review.helpful})</span>
                      <span>👎 (0)</span>
                      <button className="text-[#102749] underline">Report</button>
                    </div>
                  </article>
                ))}

                <div className="mt-14 text-center">
                  <button className="inline-flex items-center gap-3 rounded-[14px] border border-[#dbe2ea] px-6 py-4 text-[18px] font-medium text-[#102749]">
                    View all reviews
                    <ChevronDown className="h-4 w-4 stroke-[2]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-[120px]">
            <h2 className="text-[22px] font-semibold text-[#102749]">Complete the look</h2>
            <div className="mt-6 grid grid-cols-3 gap-6">
              {completeLook.map((image, index) => (
                <div key={image} className="relative h-[420px] overflow-hidden rounded-[18px] bg-[#f5f6f9]">
                  <Image src={image} alt="" fill className="object-cover" />
                  {index === 2 ? (
                    <button className="absolute bottom-4 left-4 right-4 rounded-[14px] bg-white py-4 text-[18px] font-medium text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                      View details
                    </button>
                  ) : null}
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="absolute h-4 w-4 rounded-full bg-white"
                      style={{
                        top: `${22 + dot * 18}%`,
                        left: `${52 + (dot % 2) * 10}%`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-[100px]">
            <h2 className="text-[22px] font-semibold text-[#102749]">You may also like</h2>
            <div className="relative mt-6 grid grid-cols-4 gap-6">
              {related.map((item, index) => (
                <article key={item.title}>
                  <div className="relative h-[290px] overflow-hidden rounded-[18px] bg-[#f6f7fa]">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                    {item.trending ? (
                      <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-[7px] text-[14px] font-medium text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                        🔥 Trending
                      </div>
                    ) : null}
                    <button className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                      <Heart className="h-4 w-4 stroke-[1.9]" />
                    </button>
                    {index === 0 ? (
                      <button className="absolute bottom-4 left-4 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                        <ChevronLeft className="h-5 w-5 stroke-[2]" />
                      </button>
                    ) : null}
                    {index === 3 ? (
                      <button className="absolute bottom-4 right-4 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                        <ChevronRight className="h-5 w-5 stroke-[2]" />
                      </button>
                    ) : null}
                  </div>
                  <h3 className="mt-4 text-[18px] font-medium tracking-[-0.02em] text-[#102749]">{item.title}</h3>
                  <p className="mt-2 text-[16px] text-[#71809a]">{item.category}</p>
                  <p className="mt-2 text-[16px] font-semibold text-[#102749]">{item.price}</p>
                  <div className="mt-4 flex items-center gap-[2px] text-[#182640]">
                    {[0, 1, 2, 3].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-current stroke-current" />
                    ))}
                    <Star className="h-4 w-4 stroke-current" />
                    <span className="ml-2 text-[16px] text-[#223150]">{item.reviews}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 h-[8px] rounded-full bg-[#eceff4]">
              <div className="h-full w-[68%] rounded-full bg-[#cfd5df]" />
            </div>
          </section>
        </main>
      </div>

      <footer className="mt-[108px] border-t border-[#e7ebf0]">
        <div className="mx-auto max-w-[1660px] px-10 pb-16 pt-[74px]">
          <div className="max-w-[560px]">
            <h3 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Subscribe &amp; get 10% off</h3>
            <div className="mt-6 flex gap-[10px]">
              <input
                type="email"
                placeholder="Enter email address"
                className="h-[58px] flex-1 rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#9aa6ba]"
              />
              <button className="h-[58px] rounded-[14px] bg-[#111c33] px-7 text-[16px] font-semibold text-white">Sign up</button>
            </div>
          </div>

          <div className="mt-[72px] grid grid-cols-[1fr_1fr_1fr_320px] gap-10">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="text-[17px] font-semibold text-[#102749]">{column.title}</h4>
                <ul className="mt-6 space-y-5 text-[17px] text-[#64748d]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="/">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pl-4">
              <div className="space-y-6 text-[17px] text-[#102749]">
                <Link href="/" className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 stroke-[1.9]" />
                  <span>Location</span>
                  <ChevronRight className="ml-1 h-5 w-5 stroke-[1.9]" />
                </Link>
                <Link href="/" className="flex items-center gap-3">
                  <Globe className="h-5 w-5 stroke-[1.9]" />
                  <span>United Kingdom</span>
                  <ChevronRight className="ml-1 h-5 w-5 stroke-[1.9]" />
                </Link>
                <Link href="/" className="flex items-center gap-3">
                  <Mail className="h-5 w-5 stroke-[1.9]" />
                  <span>Send us feedback</span>
                  <ChevronRight className="ml-1 h-5 w-5 stroke-[1.9]" />
                </Link>
              </div>

              <div className="mt-[52px]">
                <h4 className="text-[17px] font-semibold text-[#102749]">Stay connected</h4>
                <div className="mt-7 flex items-center gap-7 text-[#6b778c]">
                  <InstagramLogo />
                  <span className="text-[24px] leading-none">X</span>
                  <YoutubeLogo />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-[82px] flex items-center gap-5 text-[15px] text-[#6a7690]">
            <span>� 2026 Preline Labs.</span>
            <span>�</span>
            <Link href="/help/about-topic">Terms</Link>
            <span>�</span>
            <Link href="/help">Privacy</Link>
            <span>�</span>
            <Link href="/help/about-topic">Your Privacy Choices</Link>
            <Moon className="ml-1 h-5 w-5 stroke-[1.8]" />
          </div>
        </div>
      </footer>
    </div>
  );
}




