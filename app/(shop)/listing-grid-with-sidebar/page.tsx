import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Globe,
  Heart,
  Mail,
  MapPin,
  Moon,
  Search,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const categoryTabs = [
  { label: "Jeans", count: 21, image: "/images/img4.webp" },
  { label: "Jackets", count: 15, image: "/images/img52.webp" },
  { label: "Polos", count: 35, image: "/images/img55.webp" },
  { label: "Shirts", count: 47, image: "/images/img14.webp" },
  { label: "Trousers", count: 30, image: "/images/img58.webp" },
];

const products = [
  {
    title: "Mahabis Classic",
    category: "",
    price: "$99",
    image: "/images/img21.webp",
    hero: true,
  },
  {
    title: "Slim Lyocell Trousers",
    category: "Men's Trousers",
    price: "$50",
    image: "/products/slim-lyocell-trousers.jpg",
    reviews: "(1)",
  },
  {
    title: "Camo Blend Jacket",
    category: "Men's Jackets",
    price: "$40",
    originalPrice: "$60",
    image: "/products/camo-blend-jacket.jpg",
    trending: true,
    reviews: "(675)",
  },
  {
    title: "Cotton T-Shirt",
    category: "Men's T-Shirts",
    price: "$35",
    image: "/products/cotton-tshirt.jpg",
    trending: true,
    reviews: "(7)",
  },
  {
    title: "Embroidered Hoodie",
    category: "Men's Sweaters",
    price: "$69",
    image: "/products/embroidered-hoodie.jpg",
    reviews: "(234)",
  },
  {
    title: "Everyday Solid White T-Shirt",
    category: "Men's T-Shirts",
    price: "$30",
    image: "/products/solid-white-tshirt.jpg",
    reviews: "(130)",
  },
  {
    title: "Everyday Solid Black T-Shirt",
    category: "Men's T-Shirts",
    price: "$40",
    originalPrice: "$60",
    image: "/images/img12.webp",
    trending: true,
    reviews: "(99)",
  },
  {
    title: "Basic Cotton Relaxed T-Shirt",
    category: "Men's T-Shirts",
    price: "$39",
    image: "/products/white-shirt.jpg",
    reviews: "(50)",
  },
  {
    title: "Basic Cotton Relaxed T-Shirt",
    category: "Men's T-Shirts",
    price: "$89",
    image: "/images/img11.webp",
    trending: true,
    reviews: "(0)",
  },
  {
    title: "Bowling Collar Cotton Shirt",
    category: "Men's Shirts",
    price: "$125",
    image: "/images/img46.webp",
    trending: true,
    reviews: "(568)",
  },
  {
    title: "Flag Logo Crewneck Sweater",
    category: "Men's Sweaters",
    price: "$190",
    image: "/images/img49.webp",
    reviews: "(25)",
  },
  {
    title: "Denims for Days",
    category: "",
    price: "$60",
    image: "/images/img32.webp",
    promo: true,
  },
];

const categoryFilters: [string, number][] = [
  ["Shirts", 47],
  ["T-shirts", 89],
  ["Polos", 35],
  ["Trousers", 30],
  ["Jeans", 21],
  ["Shorts", 5],
  ["Jackets", 15],
];

const sizes = [
  "One size",
  "2XS",
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "2XL",
  "3XL",
  "4XL",
  "36",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "48",
  "50",
  "52",
  "54",
  "56",
  "58",
  "60",
];

const colors = [
  ["Black", 70, "#1b2438"],
  ["White", 127, "#ffffff"],
  ["Gray", 63, "#cfd5df"],
  ["Red", 32, "#ff3448"],
  ["Orange", 25, "#ff6a00"],
  ["Yellow", 15, "#f5b300"],
  ["Green", 12, "#13c759"],
  ["Blue", 86, "#3b82f6"],
] as const;

const prices: [string, number][] = [
  ["$0-$25", 53],
  ["$25-$50", 92],
  ["$50-$100", 135],
  ["$100-$150", 27],
  ["$150+", 3],
];

const fits: [string, number][] = [
  ["Classic", 38],
  ["Modern", 1],
  ["Regular", 135],
  ["Relaxed", 26],
  ["Skinny", 3],
  ["Slim", 30],
  ["Straight", 9],
];

const sleeveLengths: [string, number][] = [
  ["Long Sleeve", 56],
  ["Short Sleeve", 78],
  ["Sleeveless", 2],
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

function TrendingBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-white px-3 py-[7px] text-[14px] font-medium leading-none text-[#0f1d3b] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
      <span className="mr-2 text-[13px]">🔥</span>
      Trending
    </span>
  );
}

function Ratings({ reviews }: { reviews: string }) {
  return (
    <div className="mt-4 flex items-center gap-[2px] text-[#1a2741]">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current stroke-current" />
      ))}
      <Star className="h-4 w-4 text-[#1a2741] stroke-current" />
      <span className="ml-2 text-[16px] text-[#223150]">{reviews}</span>
    </div>
  );
}

function CheckboxRow({ label, count }: { label: string; count: number }) {
  return (
    <label className="flex items-center justify-between text-[16px] text-[#102749]">
      <span className="flex items-center gap-3">
        <span className="h-5 w-5 rounded-[6px] border border-[#cfd5df] bg-white" />
        <span>{label}</span>
      </span>
      <span className="text-[#62718c]">({count})</span>
    </label>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="h-[52px] bg-[linear-gradient(90deg,rgba(255,255,255,1)_0%,rgba(245,239,255,1)_22%,rgba(237,228,255,1)_50%,rgba(245,239,255,1)_78%,rgba(255,255,255,1)_100%)] text-center text-[15px] font-medium uppercase tracking-[0.02em] text-[#6a21d1]">
        <div className="pt-4">EXTRA 40% OFF $100+ | 20% OFF $80+</div>
      </div>

      <div className="mx-auto max-w-[1660px] px-10 pb-24 pt-2">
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

        <div className="grid grid-cols-[360px_minmax(0,1fr)] gap-10 pt-[28px]">
          <aside className="border-r border-[#e3e8ef] pr-6">
            <div className="pb-8">
              <h2 className="text-[18px] font-medium text-[#102749]">Applied filters</h2>
              <div className="mt-5 flex gap-3">
                <button className="flex items-center gap-3 rounded-[10px] bg-[#f3f5f9] px-4 py-3 text-[16px] text-[#102749]">
                  Women
                  <X className="h-4 w-4 stroke-[2]" />
                </button>
                <button className="flex items-center gap-3 rounded-[10px] bg-[#f3f5f9] px-4 py-3 text-[16px] text-[#102749]">
                  Clothing
                  <X className="h-4 w-4 stroke-[2]" />
                </button>
              </div>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <h3 className="text-[18px] font-medium text-[#102749]">Category</h3>
              <div className="mt-8 space-y-7">
                {categoryFilters.map(([label, count]) => (
                  <CheckboxRow key={label} label={label} count={count} />
                ))}
              </div>
              <button className="mt-8 inline-flex items-center gap-3 border-b border-[#102749] pb-[2px] text-[16px] text-[#102749]">
                Show more
                <ChevronDown className="h-4 w-4 stroke-[2]" />
              </button>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <h3 className="text-[18px] font-medium text-[#102749]">Size</h3>
              <div className="mt-6 grid grid-cols-3 gap-[10px]">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className="h-[46px] rounded-[12px] border border-[#d7dde6] text-[16px] text-[#102749]"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <h3 className="text-[18px] font-medium text-[#102749]">Color</h3>
              <div className="mt-8 space-y-6">
                {colors.map(([label, count, swatch], index) => (
                  <label key={label} className="flex items-center justify-between text-[16px] text-[#102749]">
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-[6px] border ${
                          index === 1 ? "border-[#cfd5df]" : "border-transparent"
                        }`}
                        style={{ backgroundColor: swatch }}
                      >
                        {index === 0 ? <Check className="h-4 w-4 stroke-[2] text-white" /> : null}
                      </span>
                      <span>{label}</span>
                    </span>
                    <span className="text-[#62718c]">({count})</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <h3 className="text-[18px] font-medium text-[#102749]">Price</h3>
              <div className="mt-8 space-y-6">
                {prices.map(([label, count]) => (
                  <CheckboxRow key={label} label={label} count={count} />
                ))}
              </div>
              <div className="mt-10 px-3 text-[16px] text-[#102749]">
                <div className="relative h-[4px] rounded-full bg-[#e3e8ef]">
                  <div className="absolute left-[36%] right-[28%] top-0 h-[4px] rounded-full bg-[#111c33]" />
                  <div className="absolute left-[36%] top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_2px_#111c33]" />
                  <div className="absolute right-[28%] top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_2px_#111c33]" />
                </div>
                <div className="mt-5 flex justify-center gap-10">
                  <span>250</span>
                  <span>-</span>
                  <span>750</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <h3 className="text-[18px] font-medium text-[#102749]">Fit</h3>
              <div className="mt-8 space-y-6">
                {fits.map(([label, count]) => (
                  <CheckboxRow key={label} label={label} count={count} />
                ))}
              </div>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <h3 className="text-[18px] font-medium text-[#102749]">Sleeve Length</h3>
              <div className="mt-8 space-y-6">
                {sleeveLengths.map(([label, count]) => (
                  <CheckboxRow key={label} label={label} count={count} />
                ))}
              </div>
            </div>

            <div className="border-t border-[#e3e8ef] py-8">
              <div className="flex gap-3">
                <button className="flex h-[52px] items-center gap-3 rounded-[14px] border border-[#d7dde6] px-5 text-[16px] font-medium text-[#102749]">
                  <X className="h-5 w-5 stroke-[2]" />
                  Clear filters
                </button>
                <button className="h-[52px] rounded-[14px] bg-[#111c33] px-9 text-[16px] font-semibold text-white">
                  Show items
                </button>
              </div>
            </div>
          </aside>

          <main className="px-0">
            <h1 className="text-[28px] font-medium tracking-[-0.03em] text-[#102749]">Men&apos;s Clothing</h1>

            <div className="mt-8 flex flex-wrap gap-3">
              {categoryTabs.map((item) => (
                <button
                  key={item.label}
                  className="flex h-[54px] items-center gap-3 rounded-full border border-[#dee4ec] bg-white pl-3 pr-6 text-[16px] text-[#102749]"
                >
                  <div className="h-[32px] w-[32px] overflow-hidden rounded-full">
                    <Image src={item.image} alt={item.label} width={32} height={32} className="h-full w-full object-cover" />
                  </div>
                  <span>
                    {item.label} ({item.count})
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-[56px] flex items-center gap-3 text-[18px] text-[#102749]">
              <span>140 Items</span>
              <span>Sort By:</span>
              <button className="flex items-center gap-3 text-[#66748e]">
                Bestseller
                <ChevronDown className="h-5 w-5 stroke-[1.9]" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-x-6 gap-y-[52px]">
              {products.map((item, index) => {
                if (item.hero) {
                  return (
                    <article key={`${item.title}-${index}`}>
                      <div className="relative h-[690px] overflow-hidden rounded-[18px]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                        <div className="absolute inset-x-0 bottom-10 text-center text-white">
                          <p className="text-[26px] font-medium">{item.price}</p>
                          <h2 className="mt-2 text-[27px] font-semibold tracking-[-0.03em]">{item.title}</h2>
                          <Link href="/" className="mt-4 inline-block border-b border-white pb-[1px] text-[18px]">
                            Shop now
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                }

                if (item.promo) {
                  return (
                    <article key={`${item.title}-${index}`}>
                      <div className="relative h-[690px] overflow-hidden rounded-[18px]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                        <div className="absolute inset-x-0 bottom-10 text-center text-white">
                          <p className="text-[24px] font-semibold">From {item.price}</p>
                          <h2 className="mt-3 text-[23px] font-semibold tracking-[-0.03em]">Denims for Days</h2>
                          <Link href="/" className="mt-4 inline-block border-b border-white pb-[1px] text-[18px]">
                            Shop now
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article key={`${item.title}-${index}`}>
                    <div className="relative h-[540px] overflow-hidden rounded-[18px] bg-[#f6f7fa]">
                      <Image src={item.image} alt={item.title} fill className="object-cover" />
                      {item.trending ? <div className="absolute left-4 top-4"><TrendingBadge /></div> : null}
                      <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                        <Heart className="h-5 w-5 stroke-[1.9]" />
                      </button>
                    </div>

                    <h3 className="mt-6 text-[18px] font-medium tracking-[-0.02em] text-[#102749]">{item.title}</h3>
                    <p className="mt-3 text-[16px] text-[#71809a]">{item.category}</p>

                    <div className="mt-3 flex items-center gap-2 text-[16px]">
                      {item.originalPrice ? <span className="text-[#8f98a8] line-through">{item.originalPrice}</span> : null}
                      <span className={item.originalPrice ? "text-[#ff3b30]" : "font-semibold text-[#102749]"}>{item.price}</span>
                    </div>

                    {item.reviews ? <Ratings reviews={item.reviews} /> : null}
                  </article>
                );
              })}
            </div>

            <div className="mt-[56px] flex items-center gap-4 text-[16px] text-[#6b778c]">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#cfd5df] border-t-transparent" />
              <span>Loading ...</span>
            </div>
          </main>
        </div>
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




