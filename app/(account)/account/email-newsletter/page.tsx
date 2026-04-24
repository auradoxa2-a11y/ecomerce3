import Image from "next/image";
import Link from "next/link";
import {
  Baby,
  Bike,
  CableCar,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Dumbbell,
  Flame,
  Footprints,
  Gamepad2,
  Gift,
  Heart,
  Leaf,
  LocateFixed,
  LogOut,
  Mail,
  MapPin,
  Mars,
  Moon,
  Mountain,
  RotateCcw,
  Sailboat,
  Search,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Trophy,
  Trees,
  User,
  Venus,
  WalletCards,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const accountNav = [
  { label: "Personal Info", href: "/account/personal-info", icon: User },
  { label: "My Orders", href: "/account/my-orders", icon: ShoppingBag },
  { label: "Order Details", href: "/account/order-details", icon: ShoppingCart },
  { label: "Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Payment", href: "/account/payment", icon: WalletCards },
  { label: "Email Newsletter", href: "/account/email-newsletter", icon: Mail, active: true },
  { label: "Gift Cards", href: "/account/gift-cards", icon: Gift },
  { label: "Returns & Refunds", href: "/account/returns-and-refunds", icon: RotateCcw },
];

const interests = [
  { label: "Gaming", icon: Gamepad2 },
  { label: "Golf", icon: Trophy },
  { label: "Fitness", icon: Dumbbell, active: true },
  { label: "Skiing", icon: CableCar },
  { label: "Biking", icon: Bike, active: true },
  { label: "Sailing", icon: Sailboat },
  { label: "Climbing", icon: Mountain },
  { label: "Hiking", icon: Trees, active: true },
];

const categoryRows = [
  {
    title: "Men",
    description: "Stay updated with the latest in men's fashion, from casual wear to sharp, tailored looks.",
    icon: Mars,
  },
  {
    title: "Women",
    description: "Discover the newest trends in women's fashion, including chic outfits and elegant accessories.",
    icon: Venus,
    on: true,
  },
  {
    title: "Kids",
    description: "Find adorable and stylish clothing for kids, with updates on the latest arrivals and seasonal collections.",
    icon: Baby,
    on: true,
  },
];

const fashionRows = [
  {
    title: "Style insider",
    description: "Get exclusive access to the latest trends, fashion tips, and special promotions.",
    icon: Shirt,
    on: true,
  },
  {
    title: "Weekly wardrobe essentials",
    description: "Elevate your wardrobe with our curated picks of must-have pieces each week.",
    icon: ShoppingBasket,
    on: true,
  },
  {
    title: "Seasonal style guide",
    description: "Transition your wardrobe seamlessly with our Seasonal Style Guide.",
    icon: Leaf,
  },
  {
    title: "The trend report",
    description: "Stay ahead of the fashion curve with our Trend Report. Explore the latest looks, runway inspirations, and how to wear them with confidence.",
    icon: Flame,
  },
  {
    title: "Outfit inspiration",
    description: "Struggling with what to wear? Our Outfit Inspiration newsletter brings you styling ideas, lookbooks, and outfit combinations to keep you looking your best for any occasion.",
    icon: Footprints,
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

function Toggle({ on = false }: { on?: boolean }) {
  return (
    <span
      className={`relative inline-flex h-[30px] w-[56px] rounded-full ${
        on ? "bg-[#d9dde5]" : "bg-[#f3f4f6]"
      }`}
    >
      <span
        className={`absolute top-[2px] h-[26px] w-[26px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)] ${
          on ? "left-[28px]" : "left-[2px]"
        }`}
      />
    </span>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1620px] px-10 pt-4">
        <header className="flex h-[92px] items-start justify-between">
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
      </div>

      <main className="mt-[2px] border-b border-[#e7ebf0]">
        <div className="mx-auto grid max-w-[1920px] grid-cols-[496px_1fr]">
          <aside className="border-r border-[#e7ebf0] pb-[120px] pl-[150px] pr-9 pt-[30px]">
            <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">Account</h1>

            <nav className="mt-8">
              <div className="space-y-[2px]">
                {accountNav.slice(0, 6).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`flex h-[46px] items-center gap-5 rounded-[12px] px-4 text-[17px] ${
                        item.active ? "bg-[#f2f4f7] text-[#102749]" : "text-[#102749]"
                      }`}
                    >
                      <Icon className="h-5 w-5 stroke-[1.8]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mx-[12px] mt-[28px] h-px bg-[#e1e6ee]" />

              <div className="mt-[26px] space-y-[2px]">
                {accountNav.slice(6).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.label} href={item.href} className="flex h-[46px] items-center gap-5 px-4 text-[17px] text-[#102749]">
                      <Icon className="h-5 w-5 stroke-[1.8]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mx-[12px] mt-[28px] h-px bg-[#e1e6ee]" />

              <Link href="/" className="mt-[26px] flex h-[46px] items-center gap-5 px-4 text-[17px] text-[#102749]">
                <LogOut className="h-5 w-5 stroke-[1.8]" />
                <span>Logout</span>
              </Link>
            </nav>
          </aside>

          <section className="px-[40px] pb-[92px] pt-[48px]">
            <h2 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Email Newsletter</h2>

            <div className="mt-[34px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Your interests</h3>
              <div className="mt-6 grid max-w-[720px] grid-cols-4 gap-[14px]">
                {interests.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      className={`flex h-[94px] flex-col items-center justify-center rounded-[14px] border text-[#102749] ${
                        item.active ? "border-[2px] border-[#273550]" : "border-[#dde3ec]"
                      }`}
                    >
                      <Icon className="h-7 w-7 stroke-[1.7]" />
                      <span className="mt-4 text-[16px]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-[38px] h-px max-w-[722px] bg-[#e1e6ee]" />

            <section className="max-w-[722px] pt-[42px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Categories</h3>
              <div className="mt-7 space-y-[34px]">
                {categoryRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.title} className="grid grid-cols-[40px_1fr_56px] items-start gap-5">
                      <Icon className="mt-[6px] h-8 w-8 stroke-[1.7] text-[#2b3950]" />
                      <div>
                        <h4 className="text-[18px] font-medium text-[#102749]">{row.title}</h4>
                        <p className="mt-[4px] max-w-[620px] text-[16px] leading-[1.55] text-[#71809a]">{row.description}</p>
                      </div>
                      <div className="pt-[10px]">
                        <Toggle on={row.on} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="mt-[40px] h-px max-w-[722px] bg-[#e1e6ee]" />

            <section className="max-w-[722px] pt-[42px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Fashion</h3>
              <div className="mt-7 space-y-[34px]">
                {fashionRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.title} className="grid grid-cols-[40px_1fr_56px] items-start gap-5">
                      <Icon className="mt-[6px] h-8 w-8 stroke-[1.7] text-[#2b3950]" />
                      <div>
                        <h4 className="text-[18px] font-medium text-[#102749]">{row.title}</h4>
                        <p className="mt-[4px] max-w-[620px] text-[16px] leading-[1.55] text-[#71809a]">{row.description}</p>
                      </div>
                      <div className="pt-[10px]">
                        <Toggle on={row.on} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="mt-[40px] h-px max-w-[722px] bg-[#e1e6ee]" />

            <label className="mt-[34px] flex items-center gap-4 text-[16px] text-[#102749]">
              <span className="h-5 w-5 rounded-[6px] border border-[#cfd5df] bg-white" />
              <span>Unsubscribe me from all marketing emails</span>
            </label>
          </section>
        </div>
      </main>

      <footer>
        <div className="mx-auto max-w-[1620px] px-[150px] pb-16 pt-[98px]">
          <div className="max-w-[560px]">
            <h3 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Subscribe &amp; get 10% off</h3>
            <div className="mt-6 flex max-w-[562px] gap-[10px]">
              <input
                type="email"
                placeholder="Enter email address"
                className="h-[58px] flex-1 rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#9aa6ba]"
              />
              <button className="h-[58px] rounded-[14px] bg-[#111c33] px-7 text-[16px] font-semibold text-white">
                Sign up
              </button>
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
            <span>&copy; 2026 Preline Labs.</span>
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




