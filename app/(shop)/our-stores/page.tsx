import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  CircleDot,
  Heart,
  LocateFixed,
  Mail,
  MapPin,
  Moon,
  Search,
  ShoppingBag,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const storeGroups = [
  {
    country: "United States",
    flag: "🇺🇸",
    columns: 3,
    stores: [
      {
        city: "New York",
        address: ["4222 River Rd, Columbus,", "31904, United States"],
        hours: "Mon - Sat: 9.30AM - 06.00PM",
        image: "/stores/new-york-store.jpg",
      },
      {
        city: "California",
        address: ["2952 S Peoria Ave, Tulsa,", "74114, United States"],
        hours: "Mon - Sat: 9.30AM - 06.00PM",
        image: "/stores/california-store.jpg",
      },
      {
        city: "Los Angeles",
        address: ["255 Dock Ln, New Tazewell,", "37825, United States"],
        hours: "Mon - Sat: 9.30AM - 06.00PM",
        image: "/stores/los-angeles-store.jpg",
      },
    ],
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    columns: 2,
    stores: [
      {
        city: "London",
        address: ["2, Avenue Mace,", "35804 Gauthier"],
        hours: "Mon - Sat: 9.30AM - 06.00PM",
        image: "/stores/london-store.jpg",
      },
      {
        city: "Manchester",
        address: ["470 Lucy Forks,", "Patriciafurt, YC7B 3UT"],
        hours: "Mon - Sat: 9.30AM - 06.00PM",
        image: "/stores/manchester-store.jpg",
      },
    ],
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

      <main className="border-b border-[#e7ebf0]">
        <div className="mx-auto max-w-[1620px] px-[150px] pb-[104px] pt-[66px]">
          <h1 className="text-[48px] font-semibold tracking-[-0.04em] text-[#102749]">Our stores</h1>

          <div className="mt-[42px] space-y-[60px]">
            {storeGroups.map((group, groupIndex) => (
              <section key={group.country} className={groupIndex > 0 ? "border-t border-[#e1e6ee] pt-[60px]" : ""}>
                <div className="flex items-center gap-4">
                  <span className="text-[26px] leading-none">{group.flag}</span>
                  <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-[#102749]">{group.country}</h2>
                </div>

                <div
                  className={`mt-6 grid gap-[24px] ${
                    group.columns === 3 ? "grid-cols-3" : "grid-cols-2 max-w-[796px]"
                  }`}
                >
                  {group.stores.map((store) => (
                    <article key={store.city} className="overflow-hidden rounded-[20px] border border-[#dbe2ea] bg-white">
                      <div className="relative h-[240px] overflow-hidden rounded-t-[20px]">
                        <Image src={store.image} alt={store.city} fill className="object-cover" />
                      </div>

                      <div className="px-[26px] pb-[28px] pt-[22px]">
                        <h3 className="text-[18px] font-medium text-[#102749]">{store.city}</h3>
                        <div className="mt-3 text-[16px] leading-[1.5] text-[#71809a]">
                          {store.address.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>

                        <div className="mt-8">
                          <h4 className="text-[16px] font-semibold text-[#102749]">Business hours</h4>
                          <p className="mt-3 text-[16px] text-[#71809a]">{store.hours}</p>
                        </div>

                        <Link href="/" className="mt-8 inline-flex items-center gap-3 border-b border-[#102749] pb-[1px] text-[16px] text-[#102749]">
                          <span>Get direction</span>
                          <ChevronRight className="h-4 w-4 stroke-[2]" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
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




