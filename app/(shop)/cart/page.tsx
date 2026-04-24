import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Gift,
  Globe,
  Heart,
  Mail,
  MapPin,
  Moon,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Undo2,
  User,
  X,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const cartItems = [
  {
    title: "Nike Air Force 1",
    price: "$149",
    image: "/products/nike-air-force-1.jpg",
    color: "White",
    size: "US 10",
  },
  {
    title: "Camo Blend Jacket",
    price: "$40",
    originalPrice: "$60",
    image: "/products/camo-blend-jacket.jpg",
    color: "Camo",
    size: "M",
    lowStock: true,
  },
  {
    title: "Mahabis Classic",
    price: "$40",
    image: "/images/img21.webp",
    color: "White",
    size: "M",
  },
];

const highlights = [
  {
    title: "Secure checkout",
    text: "Guaranteed safe checkout",
    icon: ShieldCheck,
  },
  {
    title: "Free shipping",
    text: "on orders over $50",
    icon: Truck,
  },
  {
    title: "30 days return",
    text: "purchase with confidence",
    icon: Undo2,
  },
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

export default function Page() {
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
            <User className="h-5 w-5 stroke-[1.9]" />
          </div>
        </header>

        <main className="grid grid-cols-[1fr_470px] gap-[98px] px-0 pt-6">
          <div>
            <div className="flex items-center justify-between rounded-[16px] bg-[linear-gradient(90deg,#ffe8e0_0%,#e8d7ff_52%,#c9d8ff_100%)] px-8 py-7">
              <div className="flex items-center gap-5">
                <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-[18px] bg-[#ffbf1a] shadow-[inset_0_-8px_0_rgba(255,157,0,0.35)]">
                  <Gift className="h-9 w-9 stroke-[2.1] text-white" />
                  <span className="absolute -left-1 top-2 h-6 w-6 rounded-full bg-[#ef334f]" />
                  <span className="absolute right-1 top-1 h-6 w-6 rounded-full bg-[#ef334f]" />
                </div>
                <div>
                  <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-[#e65200]">Choose your free gift</h2>
                  <p className="mt-2 text-[16px] text-[#102749]">When you spend $30. Use code SUMMER.</p>
                </div>
              </div>
              <button className="text-[#102749]">
                <X className="h-5 w-5 stroke-[2]" />
              </button>
            </div>

            <h1 className="mt-8 text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">Shopping bag</h1>

            <div className="mt-8">
              {cartItems.map((item, index) => (
                <article key={item.title} className={`${index === 0 ? "" : "border-t border-[#e7ebf0]"} py-8`}>
                  <div className="grid grid-cols-[160px_1fr] gap-7">
                    <div className="relative">
                      <div className="relative h-[200px] overflow-hidden rounded-[18px] bg-[#f6f7fa]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                      </div>
                      <button className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                        <Heart className="h-4 w-4 stroke-[1.9]" />
                      </button>
                    </div>

                    <div>
                      <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#102749]">{item.title}</h2>
                      <div className="mt-3 flex items-center gap-2 text-[18px]">
                        {item.originalPrice ? <span className="text-[#8f98a8] line-through">{item.originalPrice}</span> : null}
                        <span className={item.originalPrice ? "text-[#ff3b30]" : "font-semibold text-[#102749]"}>{item.price}</span>
                      </div>
                      {item.lowStock ? <p className="mt-3 text-[16px] text-[#ff6a00]">◌ Low in stock</p> : null}

                      <div className="mt-6 grid grid-cols-3 gap-[46px]">
                        <div>
                          <p className="text-[16px] text-[#71809a]">Color</p>
                          <button className="mt-3 rounded-[12px] border border-[#dbe2ea] px-4 py-3 text-[16px] text-[#102749]">
                            {item.color}
                          </button>
                        </div>
                        <div>
                          <p className="text-[16px] text-[#71809a]">Size</p>
                          <button className="mt-3 rounded-[12px] border border-[#dbe2ea] px-4 py-3 text-[16px] text-[#102749]">
                            {item.size}
                          </button>
                        </div>
                        <div>
                          <p className="text-[16px] text-[#71809a]">Quantity</p>
                          <button className="mt-3 flex h-[48px] w-[72px] items-center justify-between rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                            <span>1</span>
                            <ChevronDown className="h-4 w-4 stroke-[2]" />
                          </button>
                        </div>
                      </div>

                      <button className="mt-6 border-b border-[#102749] pb-[2px] text-[16px] text-[#102749]">Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="border-t border-[#e7ebf0] pt-8">
              <div className="grid grid-cols-3 gap-12">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <Icon className="mt-1 h-6 w-6 stroke-[1.9] text-[#102749]" />
                      <div>
                        <h3 className="text-[18px] font-semibold text-[#102749]">{item.title}</h3>
                        <p className="mt-1 text-[16px] leading-[1.45] text-[#71809a]">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <section className="mt-[110px]">
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">You may also like</h2>
              <div className="relative mt-8 grid grid-cols-4 gap-6">
                {related.map((item, index) => (
                  <article key={item.title}>
                    <div className="relative h-[420px] overflow-hidden rounded-[18px] bg-[#f6f7fa]">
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
          </div>

          <aside className="pt-1">
            <h2 className="text-[32px] font-semibold tracking-[-0.03em] text-[#102749]">Order summary</h2>
            <div className="mt-10 space-y-6 text-[18px] text-[#102749]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">$229</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>—</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Estimated Tax</span>
                <button className="border-b border-[#71809a] pb-[1px] text-[#71809a]">Calculate</button>
              </div>
              <div className="flex items-center justify-between">
                <span>Promo code</span>
                <button className="border-b border-[#71809a] pb-[1px] text-[#71809a]">Enter code</button>
              </div>
              <div className="flex items-center justify-between">
                <span>Sale</span>
                <span className="text-[#102749]">-$20</span>
              </div>
            </div>

            <div className="mt-8 flex items-end justify-between">
              <span className="text-[22px] font-semibold text-[#102749]">Total</span>
              <div className="text-right">
                <div className="text-[18px] text-[#102749]">USD <span className="text-[20px] font-semibold">$229</span></div>
              </div>
            </div>

            <button className="mt-[108px] flex h-[60px] w-full items-center justify-center rounded-[14px] border border-[#dbe2ea] bg-white text-[22px] font-semibold text-[#1a60b7]">
              <span className="text-[#1a60b7]">Pay</span>
              <span className="ml-1 text-[#233a8b]">Pal</span>
            </button>
          </aside>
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




