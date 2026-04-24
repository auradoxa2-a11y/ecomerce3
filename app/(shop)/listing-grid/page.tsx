import Image from "next/image";
import Link from "next/link";
import {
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
  SlidersHorizontal,
  Star,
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
      {[0, 1, 2, 3].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current stroke-current" />
      ))}
      <Star className="h-4 w-4 fill-current stroke-current" />
      <Star className="h-4 w-4 text-[#1a2741] stroke-current" />
      <span className="ml-2 text-[16px] text-[#223150]">{reviews}</span>
    </div>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="h-[52px] bg-[linear-gradient(90deg,rgba(255,255,255,1)_0%,rgba(245,239,255,1)_22%,rgba(237,228,255,1)_50%,rgba(245,239,255,1)_78%,rgba(255,255,255,1)_100%)] text-center text-[15px] font-medium uppercase tracking-[0.02em] text-[#6a21d1]">
        <div className="pt-4">UP TO 70% OFF SUMMER SALE</div>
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

        <main className="px-0 pt-[34px]">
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

          <div className="mt-[64px] flex items-center justify-between">
            <button className="flex items-center gap-3 text-[16px] text-[#102749]">
              <SlidersHorizontal className="h-5 w-5 stroke-[1.9]" />
              <span>Filter</span>
            </button>

            <div className="flex items-center gap-5 text-[18px] text-[#102749]">
              <span>140 Items</span>
              <span className="text-[#cdd3dd]">|</span>
              <span>Sort By:</span>
              <button className="flex items-center gap-3 text-[#66748e]">
                Bestseller
                <ChevronDown className="h-5 w-5 stroke-[1.9]" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-4 gap-x-6 gap-y-[52px]">
            {products.map((item, index) => {
              if (item.hero) {
                return (
                  <article key={`${item.title}-${index}`}>
                    <div className="relative h-[680px] overflow-hidden rounded-[18px]">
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
                    <div className="relative h-[680px] overflow-hidden rounded-[18px]">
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




