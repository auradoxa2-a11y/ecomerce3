import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  CircleDot,
  Heart,
  LampDesk,
  LocateFixed,
  Mail,
  MapPin,
  Moon,
  MonitorPlay,
  Search,
  Shirt,
  ShoppingBag,
  Smartphone,
  Speaker,
  ToyBrick,
  Watch,
  WavesLadder,
  Wind,
  Wrench,
  Glasses,
  BadgePlus,
  CarFront,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const featureCards = [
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

const sliderCards = [
  { title: "DRESSES", image: "/images/img35.webp" },
  { title: "SUITS", image: "/images/img3.webp" },
  { title: "SHOES", image: "/collections/nike-shoes-main.jpg" },
  { title: "JACKETS", image: "/images/img32.webp" },
  { title: "TROUSERS", image: "/images/img61.webp" },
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
    <span className="inline-flex items-center rounded-full border border-[#d8dee8] bg-white px-3 py-[6px] text-[12px] font-medium leading-none text-[#0f1d3b]">
      <span className="mr-2 text-[12px]">🔥</span>
      Trending
    </span>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1382px] px-7 pb-24 pt-4">
        <header className="flex h-[92px] items-start justify-between px-3">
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

        <section className="grid grid-cols-[279px_minmax(0,1fr)] gap-[38px] px-0 pb-0 pt-[28px]">
          <aside className="pt-px text-[#102749]">
            <div className="rounded-[14px] bg-[#f0f2f7] px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-[19px] w-[19px] stroke-[1.9]" />
                  <span className="text-[18px] font-medium">TV &amp; home appliances</span>
                </div>
                <ChevronDown className="h-5 w-5 -rotate-180 stroke-[1.9]" />
              </div>
            </div>

            <div className="ml-[22px] mt-[6px] border-l border-[#d9dfea] pl-[12px]">
              <div className="rounded-[12px] bg-[#f0f2f7] px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[18px] font-medium">TV &amp; video devices</span>
                  <ChevronDown className="h-5 w-5 -rotate-180 stroke-[1.9]" />
                </div>
              </div>

              <div className="ml-[22px] border-l border-[#d9dfea] pl-[26px] pt-4">
                <div className="space-y-[22px] text-[18px]">
                  <p>Accessories</p>
                  <p>Kitchen</p>
                  <div className="flex items-center justify-between pr-3">
                    <span>Living room</span>
                    <TrendingBadge />
                  </div>
                </div>
              </div>

              <div className="space-y-[24px] pt-5 text-[18px]">
                <p>Cooling &amp; air treatment</p>
                <p>Vacuums &amp; floor care</p>
              </div>
            </div>

            <div className="ml-[22px] mt-5 border-l border-[#d9dfea] pl-0">
              <div className="space-y-7 pl-0 pt-2 text-[18px]">
                <div className="flex items-center justify-between pl-0 pr-3">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-[19px] w-[19px] stroke-[1.9]" />
                    <span>Electronic devices</span>
                  </div>
                  <ChevronDown className="h-5 w-5 -rotate-180 stroke-[1.9]" />
                </div>
                <div className="flex items-center gap-3">
                  <Shirt className="h-[19px] w-[19px] stroke-[1.9]" />
                  <span>Clothing</span>
                </div>
                <div className="flex items-center justify-between pr-3">
                  <div className="flex items-center gap-3">
                    <WavesLadder className="h-[19px] w-[19px] stroke-[1.9]" />
                    <span>Accessories</span>
                  </div>
                  <TrendingBadge />
                </div>
                <div className="flex items-center justify-between pr-3">
                  <div className="flex items-center gap-3">
                    <Heart className="h-[19px] w-[19px] stroke-[1.9]" />
                    <span>Health &amp; beauty</span>
                  </div>
                  <ChevronDown className="h-5 w-5 -rotate-180 stroke-[1.9]" />
                </div>
                <div className="flex items-center gap-3">
                  <Speaker className="h-[19px] w-[19px] stroke-[1.9]" />
                  <span>Sound system</span>
                </div>
                <div className="flex items-center gap-3">
                  <Watch className="h-[19px] w-[19px] stroke-[1.9]" />
                  <span>Smartwatch</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wrench className="h-[19px] w-[19px] stroke-[1.9]" />
                  <span>Tools</span>
                </div>
                <div className="flex items-center gap-3">
                  <Glasses className="h-[19px] w-[19px] stroke-[1.9]" />
                  <span>Glasses</span>
                </div>
                <div className="flex items-center justify-between pr-3">
                  <div className="flex items-center gap-3">
                    <ToyBrick className="h-[19px] w-[19px] stroke-[1.9]" />
                    <span>Babies &amp; Toys</span>
                  </div>
                  <ChevronDown className="h-5 w-5 -rotate-180 stroke-[1.9]" />
                </div>
                <div className="flex items-center justify-between pr-3">
                  <div className="flex items-center gap-3">
                    <CarFront className="h-[19px] w-[19px] stroke-[1.9]" />
                    <span>Automative &amp; motorcycles</span>
                  </div>
                  <ChevronDown className="h-5 w-5 -rotate-180 stroke-[1.9]" />
                </div>
              </div>
            </div>
          </aside>

          <div>
            <div className="relative overflow-hidden rounded-[16px]">
              <Image
                src="/hero/summer-sale.jpg"
                alt="Summer sale"
                width={978}
                height={318}
                className="h-[318px] w-full object-cover"
                priority
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <p className="mb-5 text-[20px] font-normal tracking-[-0.02em]">SUMMER SALE</p>
                <h1 className="mb-9 text-[60px] font-semibold leading-none tracking-[-0.045em]">Up to 50% off</h1>
                <div className="flex items-center gap-8 text-[20px]">
                  <Link href="/" className="border-b border-white pb-[1px]">
                    Shop men
                  </Link>
                  <Link href="/" className="border-b border-white pb-[1px]">
                    Shop women
                  </Link>
                </div>
              </div>
            </div>

            <section className="px-0 pb-0 pt-[98px]">
              <h2 className="mx-auto max-w-[640px] text-center text-[54px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#102749]">
                The better way to shop with Preline top-products
              </h2>

              <div className="mt-[52px] grid grid-cols-2 gap-[24px]">
                {featureCards.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[18px] border border-[#d9dfe8] bg-white px-[6px] pb-8 pt-[6px] text-center shadow-[0_0_0_1px_rgba(217,223,232,0.12)]"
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
                    <Link href="/" className="mt-6 inline-block border-b border-[#102749] pb-[1px] text-[17px] text-[#102749]">
                      View all
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            <section className="px-0 pb-0 pt-[86px]">
              <div className="grid grid-cols-6 items-center justify-items-center gap-8 py-4">
                <AdidasLogo />
                <NikeLogo />
                <NewBalanceLogo />
                <NorthFaceLogo />
                <PumaLogo />
                <HMLogo />
              </div>
            </section>

            <section className="px-0 pb-0 pt-[104px]">
              <div className="relative">
                <div className="grid grid-cols-5 gap-[22px]">
                  {sliderCards.map((item, index) => (
                    <article key={item.title} className="relative">
                      <div className="relative h-[203px] overflow-hidden rounded-[16px]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                      </div>
                      <div
                        className={`absolute inset-x-0 top-[84px] flex ${index === 0 ? "justify-start pl-[14px]" : index === 4 ? "justify-end pr-[14px]" : "justify-center"}`}
                      >
                        <button
                          className={`inline-flex h-[44px] items-center rounded-full border border-[#d8dee8] bg-white px-6 text-[15px] font-medium tracking-[0.02em] text-[#102749] ${
                            index === 0 || index === 4 ? "gap-3" : ""
                          }`}
                        >
                          {index === 0 ? <ChevronRight className="h-4 w-4 rotate-180 stroke-[2]" /> : null}
                          {item.title}
                          {index === 4 ? <ChevronRight className="h-4 w-4 stroke-[2]" /> : null}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="mt-3 h-[8px] w-full rounded-full bg-[#eceff4]">
                  <div className="h-full w-[83%] rounded-full bg-[#cfd5df]" />
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>

      <footer className="mt-[84px] border-t border-[#e7ebf0]">
        <div className="mx-auto max-w-[1382px] px-10 pb-16 pt-[74px]">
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
                  <LocateFixed className="h-5 w-5 stroke-[1.9]" />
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
            <span>(c) 2026 Preline Labs.</span>
            <span>&bull;</span>
            <Link href="/help/about-topic">Terms</Link>
            <span>&bull;</span>
            <Link href="/help">Privacy</Link>
            <span>&bull;</span>
            <Link href="/help/about-topic">Your Privacy Choices</Link>
            <Moon className="ml-1 h-5 w-5 stroke-[1.8]" />
          </div>
        </div>
      </footer>
    </div>
  );
}




