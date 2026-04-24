import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  CircleDot,
  Gift,
  Heart,
  LocateFixed,
  LogOut,
  Mail,
  MapPin,
  Moon,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  WalletCards,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const accountNav = [
  { label: "Personal Info", href: "/account/personal-info", icon: User },
  { label: "My Orders", href: "/account/my-orders", icon: ShoppingBag },
  { label: "Order Details", href: "/account/order-details", icon: ShoppingCart },
  { label: "Addresses", href: "/account/addresses", icon: MapPin, active: true },
  { label: "Payment", href: "/account/payment", icon: WalletCards },
  { label: "Email Newsletter", href: "/account/email-newsletter", icon: Mail },
  { label: "Gift Cards", href: "/account/gift-cards", icon: Gift },
  { label: "Returns & Refunds", href: "/account/returns-and-refunds", icon: RotateCcw },
];

const addresses = [
  {
    title: "Breannabury",
    defaultTag: true,
    lines: [
      "James Collins",
      "280 Suzanne Throughway",
      "New York, Breannabury, OR 45801, US",
      "+44 000 000 0001",
    ],
    actions: [
      { label: "Edit" },
      { label: "Remove", muted: true },
      { label: "Set as default", muted: true },
    ],
  },
  {
    title: "Portland",
    lines: [
      "James Collins",
      "9455 Ne Alderwood Rd",
      "C/O Uzw-Fh Portland Oregon 97252",
      "Portland, Or 97252-1777",
      "+(01) 503 914 6317",
    ],
    actions: [{ label: "Edit" }, { label: "Remove" }, { label: "Set as default" }],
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

          <section className="px-[40px] pb-[116px] pt-[48px]">
            <h2 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Addresses</h2>

            <div className="mt-7 grid grid-cols-[390px_390px_1fr] gap-[26px]">
              {addresses.map((address) => (
                <div key={address.title} className="rounded-[22px] bg-[#f7f7f8] p-[6px]">
                  <div className="rounded-[18px] border border-[#eceef2] bg-white px-[26px] pb-[24px] pt-[24px]">
                    <div className="flex items-start justify-between">
                      <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#102749]">{address.title}</h3>
                      {address.defaultTag ? (
                        <span className="rounded-full border border-[#1e2a44] px-4 py-[4px] text-[14px] font-semibold text-[#102749]">
                          Default
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-5 space-y-[2px] text-[16px] leading-[1.55] text-[#102749]">
                      {address.lines.map((line) => (
                        <p key={line} className={line.startsWith("+") ? "pt-4" : ""}>
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-4 px-6 py-5 text-[16px]">
                    {address.actions.map((action, index) => (
                      <div key={action.label} className="flex items-center gap-4">
                        <Link
                          href="/"
                          className={`border-b pb-[1px] ${
                            "muted" in action && action.muted
                              ? "border-[#adb6c5] text-[#7f8a9f]"
                              : "border-[#102749] text-[#102749]"
                          }`}
                        >
                          {action.label}
                        </Link>
                        {index < address.actions.length - 1 ? <span className="text-[#c6ceda]">|</span> : null}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <button className="flex h-[300px] flex-col items-center justify-center rounded-[22px] border border-dashed border-[#b8c0cf] text-[#102749]">
                <Plus className="h-10 w-10 stroke-[1.6] text-[#7f8aa0]" />
                <span className="mt-5 text-[18px]">Add address</span>
              </button>
            </div>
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




