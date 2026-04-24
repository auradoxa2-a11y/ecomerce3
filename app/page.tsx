import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Heart,
  Mail,
  MapPin,
  Moon,
  Search,
  ShieldCheck,
  Truck,
  Undo2,
  X,
} from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const quickCategories = [
  { title: "T-Shirts", image: "/classics/shirts.jpg" },
  { title: "Trousers", image: "/classics/trousers.jpg" },
  { title: "Shoes", image: "/classics/sneakers.jpg" },
  { title: "Jackets", image: "/classics/jackets.jpg" },
];

const trendingProducts = [
  {
    title: "Slim Lyocell Trousers",
    category: "Men's Trousers",
    price: "$50",
    image: "/products/slim-lyocell-trousers.jpg",
    trending: false,
    quickView: false,
  },
  {
    title: "Camo Blend Jacket",
    category: "Men's Jackets",
    price: "$140",
    image: "/products/camo-blend-jacket.jpg",
    trending: true,
    quickView: false,
  },
  {
    title: "Cotton T-Shirt",
    category: "Men's T-Shirts",
    price: "$35",
    image: "/products/cotton-tshirt.jpg",
    trending: true,
    quickView: false,
  },
  {
    title: "Embroidered Hoodie",
    category: "Men's Sweaters",
    price: "$69",
    image: "/products/embroidered-hoodie.jpg",
    trending: false,
    quickView: true,
  },
];

const topCollections = [
  {
    title: "Nike Shoes",
    price: "Starting from $99",
    mainImage: "/collections/nike-shoes-main.jpg",
    sideTop: "/collections/nike-shoes-1.jpg",
    sideBottom: "/collections/nike-shoes-2.jpg",
  },
  {
    title: "Men's Clothing",
    price: "Starting from $39",
    mainImage: "/collections/hoodies-main.jpg",
    sideTop: "/products/solid-white-tshirt.jpg",
    sideBottom: "/collections/hoodies-2.jpg",
  },
  {
    title: "Women's Clothing",
    price: "Starting from $59",
    mainImage: "/collections/jackets-main.jpg",
    sideTop: "/collections/jackets-1.jpg",
    sideBottom: "/collections/jackets-2.jpg",
  },
];

const classicShoes = [
  { title: "AIR JORDAN", image: "/images/img8.webp" },
  { title: "AIR JORDAN 1", image: "/images/img9.webp" },
  { title: "DUNK", image: "/images/img1.webp" },
  { title: "AIR FORCE 1", image: "/products/nike-air-force-1.jpg" },
  { title: "BLAZER", image: "/collections/nike-shoes-1.jpg" },
  { title: "ADIDAS", image: "/collections/nike-shoes-main.jpg" },
];

const highlights = [
  {
    title: "Secure checkout",
    text: "Shop with confidence using our encrypted payment system that protects your sensitive information.",
    icon: ShieldCheck,
  },
  {
    title: "Free shipping",
    text: "Enjoy complimentary delivery on all orders, with no minimum purchase required.",
    icon: Truck,
  },
  {
    title: "30 days return",
    text: "Not satisfied? Return any item within 30 days of purchase for a full refund or exchange.",
    icon: Undo2,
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

function AdidasLogo() {
  return (
    <svg viewBox="0 0 140 56" className="h-10 w-28 fill-[#172744]" aria-hidden="true">
      <path d="M18 44 35 34 19 7 4 16Zm24-13 17-10L42 0 27 10Zm25-13 17-10L69 0 53 9Z" />
    </svg>
  );
}

function NikeLogo() {
  return (
    <svg viewBox="0 0 160 60" className="h-10 w-24 fill-[#172744]" aria-hidden="true">
      <path d="M22 39c15-13 35-22 111-31-31 15-56 30-85 46-16 9-31 3-26-15Z" />
    </svg>
  );
}

function NewBalanceLogo() {
  return (
    <div className="flex h-10 w-28 items-center justify-center text-[#172744]">
      <div className="text-center leading-none">
        <div className="text-[30px] font-black tracking-[-0.08em]">NB</div>
        <div className="-mt-1 text-[10px] font-semibold uppercase tracking-[0.06em]">new balance</div>
      </div>
    </div>
  );
}

function NorthFaceLogo() {
  return (
    <div className="flex h-10 w-28 items-center justify-center text-[#172744]">
      <div className="text-center text-[11px] font-black uppercase leading-[0.95] tracking-[0.06em]">
        <div>The North</div>
        <div>Face</div>
      </div>
    </div>
  );
}

function PumaLogo() {
  return (
    <svg viewBox="0 0 120 50" className="h-10 w-24 fill-[#172744]" aria-hidden="true">
      <path d="M25 34c11-1 18-9 23-16 9 1 17 2 26 0l6 6c4 0 8-1 12-4-3 6-8 10-16 12-8 2-16 2-24 1l-8 8-6-2 2-7c-6 2-11 3-15 2Z" />
    </svg>
  );
}

function HMLogo() {
  return (
    <div className="flex h-10 w-24 items-center justify-center text-[34px] font-black italic leading-none tracking-[-0.08em] text-[#172744]">
      H&amp;M
    </div>
  );
}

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

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1660px] px-10 pb-24 pt-4">
        <SiteHeader maxWidthClassName="max-w-[1660px]" outerClassName="" innerClassName="px-4" />

        <section className="px-0 pb-0 pt-[10px]">
          <div className="relative overflow-hidden rounded-[18px]">
            <Image
              src="/hero/fall-favorites.jpg"
              alt="Fall favorites"
              width={1560}
              height={770}
              className="h-[800px] w-full object-cover"
              priority
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h1 className="text-[66px] font-semibold leading-none tracking-[-0.045em]">Fall favorites</h1>
              <p className="mt-5 max-w-[760px] text-center text-[21px] leading-[1.45]">
                Our always-in-season staple, in brand new colors and your favorite fits.
              </p>
              <Link href="/categories" className="mt-14 border-b border-white pb-[1px] text-[20px]">
                Shop women&apos;s clothing
              </Link>
            </div>

            <button className="absolute left-[20px] top-1/2 flex h-[54px] w-[54px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102749] shadow-sm">
              <ChevronLeft className="h-6 w-6 stroke-[2.1]" />
            </button>
            <button className="absolute right-[20px] top-1/2 flex h-[54px] w-[54px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102749] shadow-sm">
              <ChevronRight className="h-6 w-6 stroke-[2.1]" />
            </button>

            <div className="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 items-center rounded-full bg-white px-4 py-2 text-[16px] text-[#102749]">
              1 / 3
            </div>
          </div>
        </section>

        <section className="px-0 pb-0 pt-[98px]">
          <div className="flex items-start justify-center gap-[36px]">
            {quickCategories.map((item) => (
              <div key={item.title} className="w-[118px] text-center">
                <div className="mx-auto h-[118px] w-[118px] overflow-hidden rounded-full">
                  <Image src={item.image} alt={item.title} width={118} height={118} className="h-full w-full object-cover" />
                </div>
                <p className="mt-5 text-[18px] font-normal leading-none text-[#0f1d3b]">{item.title}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-0 pb-0 pt-[130px]">
          <h2 className="text-center text-[56px] font-semibold tracking-[-0.045em] text-[#102749]">Trending now</h2>

          <div className="mx-auto mt-10 flex h-[56px] w-[402px] rounded-[16px] border border-[#dbe2ea] p-[3px]">
            <button className="flex-1 rounded-[13px] bg-[#f5f6f9] text-[18px] font-medium text-[#102749]">Men</button>
            <button className="flex-1 rounded-[13px] text-[18px] font-medium text-[#102749]">Women</button>
          </div>

          <div className="relative mt-[60px] grid grid-cols-4 gap-[24px]">
            {trendingProducts.map((item) => (
              <article key={item.title} className="relative">
                <div className="relative h-[620px] overflow-hidden rounded-[18px] bg-[#f6f7fa]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                  {item.trending ? <div className="absolute left-4 top-4"><TrendingBadge /></div> : null}
                  <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                    <Heart className="h-5 w-5 stroke-[1.9]" />
                  </button>
                  {item.quickView ? (
                    <button className="absolute bottom-[26px] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                      <Search className="h-4 w-4 stroke-[2]" />
                      Quick view
                    </button>
                  ) : null}
                </div>
                <h3 className="mt-6 text-[18px] font-medium tracking-[-0.02em] text-[#102749]">{item.title}</h3>
                <p className="mt-3 text-[16px] text-[#71809a]">{item.category}</p>
                <p className="mt-3 text-[16px] font-semibold text-[#102749]">{item.price}</p>
              </article>
            ))}

            <button className="absolute -left-[18px] top-[270px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
              <ChevronLeft className="h-5 w-5 stroke-[2.1]" />
            </button>
            <button className="absolute -right-[18px] top-[270px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
              <ChevronRight className="h-5 w-5 stroke-[2.1]" />
            </button>
          </div>

          <div className="pt-[58px] text-center">
            <Link href="/listing-grid" className="inline-flex items-center gap-3 border-b border-[#102749] pb-[2px] text-[20px] text-[#102749]">
              Shop all men
              <ChevronRight className="h-5 w-5 stroke-[2]" />
            </Link>
          </div>
        </section>

        <section className="px-0 pb-0 pt-[142px]">
          <h2 className="mx-auto max-w-[760px] text-center text-[56px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#102749]">
            The better way to shop with Preline top-products
          </h2>

          <div className="mt-[62px] grid grid-cols-3 gap-[24px]">
            {topCollections.map((item) => (
              <article
                key={item.title}
                className="rounded-[18px] border border-[#d9dfe8] bg-white px-[6px] pb-9 pt-[6px] text-center shadow-[0_0_0_1px_rgba(217,223,232,0.12)]"
              >
                <div className="grid h-[392px] grid-cols-[1.62fr_1fr] gap-[6px] overflow-hidden rounded-[14px]">
                  <div className="relative overflow-hidden rounded-[10px]">
                    <Image src={item.mainImage} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="grid gap-[6px]">
                    <div className="relative overflow-hidden rounded-[10px]">
                      <Image src={item.sideTop} alt="" fill className="object-cover" />
                    </div>
                    <div className="relative overflow-hidden rounded-[10px]">
                      <Image src={item.sideBottom} alt="" fill className="object-cover" />
                    </div>
                  </div>
                </div>
                <h3 className="mt-9 text-[24px] font-medium tracking-[-0.03em] text-[#102749]">{item.title}</h3>
                <p className="mt-3 text-[17px] text-[#6e7a90]">{item.price}</p>
              <Link href="/product/mahabis-classic" className="mt-6 inline-block border-b border-[#102749] pb-[1px] text-[17px] text-[#102749]">
                  View all
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="px-0 pb-0 pt-[94px]">
          <div className="grid grid-cols-6 items-center justify-items-center gap-8 py-4">
            <AdidasLogo />
            <NikeLogo />
            <NewBalanceLogo />
            <NorthFaceLogo />
            <PumaLogo />
            <HMLogo />
          </div>
        </section>

        <section className="px-0 pb-0 pt-[132px]">
          <h2 className="text-center text-[56px] font-semibold tracking-[-0.045em] text-[#102749]">Shoes by classics</h2>

          <div className="mt-[68px] grid grid-cols-6 gap-[24px]">
            {classicShoes.map((item) => (
              <article key={item.title} className="text-center">
                <div className="relative h-[200px] overflow-hidden rounded-[16px] bg-[#f7f8fb]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                  <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
                    {item.title}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-0 pb-0 pt-[120px]">
          <div className="grid grid-cols-3 gap-[80px]">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center text-[#102749]">
                    <Icon className="h-8 w-8 stroke-[1.9]" />
                  </div>
                  <h3 className="mt-7 text-[18px] font-semibold text-[#102749]">{item.title}</h3>
                  <p className="mx-auto mt-5 max-w-[460px] text-[16px] leading-[1.65] text-[#71809a]">{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>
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

      <div className="fixed bottom-8 right-8 z-20 w-[430px] rounded-[22px] border border-[#e2e7ef] bg-white p-6 shadow-[0_20px_48px_rgba(16,39,73,0.14)]">
        <button className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f5f9] text-[#102749]">
          <X className="h-5 w-5 stroke-[2]" />
        </button>
        <h3 className="text-center text-[20px] font-semibold tracking-[-0.03em] text-[#102749]">Rate your purchases</h3>

        <div className="mt-6 rounded-[18px] border border-[#e2e7ef] p-5">
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1">
              <h4 className="text-[18px] font-medium text-[#102749]">Windrunner</h4>
              <p className="mt-2 text-[16px] text-[#71809a]">Color: White, Size: M</p>
              <button className="mt-5 rounded-[12px] bg-[#f1f3f8] px-4 py-3 text-[16px] font-medium text-[#102749]">
                Rate product
              </button>
            </div>
            <div className="relative h-[112px] w-[98px] overflow-hidden rounded-[16px]">
              <Image src="/images/img55.webp" alt="Windrunner" fill className="object-cover" />
            </div>
            <button className="absolute right-3 top-1/2 flex h-[52px] w-[52px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102749] shadow-[0_0_0_1px_rgba(216,222,232,0.8)]">
              <ChevronRight className="h-5 w-5 stroke-[2.1]" />
            </button>
          </div>
          <div className="mt-4 h-[10px] w-full rounded-full bg-[#e7ebf1]">
            <div className="h-full w-[34%] rounded-full bg-[#c7cfdb]" />
          </div>
        </div>

        <button className="mt-5 w-full rounded-[14px] border border-[#e2e7ef] px-6 py-4 text-[16px] font-medium text-[#102749]">
          I&apos;ll leave a review later
        </button>
      </div>
    </div>
  );
}



