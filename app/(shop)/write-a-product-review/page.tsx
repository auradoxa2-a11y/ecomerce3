import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  CircleDot,
  Heart,
  ImagePlus,
  LocateFixed,
  Mail,
  MapPin,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  Star,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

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

function RatingBoxes() {
  return (
    <div className="mt-4 grid grid-cols-5 gap-3">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          className="flex h-[72px] flex-col items-center justify-center rounded-[14px] border border-[#dbe2ea] text-[#102749]"
        >
          <span className="text-[18px]">{value}</span>
          <Star className="mt-2 h-5 w-5 stroke-[1.8]" />
        </button>
      ))}
    </div>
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
        <div className="mx-auto max-w-[1620px] px-10 pb-[96px] pt-[88px]">
          <div className="mx-auto max-w-[560px]">
            <h1 className="text-center text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Write your review</h1>

            <div className="mt-[46px] flex items-center gap-6 rounded-[18px] border border-[#dbe2ea] bg-white px-4 py-[14px]">
              <div className="relative h-[80px] w-[80px] overflow-hidden rounded-[14px] bg-[#f4f4f5]">
                <Image src="/collections/nike-shoes-1.jpg" alt="Nike SB Zoom Blazer Mid Electric" fill className="object-cover" />
              </div>
              <h2 className="text-[18px] font-medium text-[#102749]">Nike SB Zoom Blazer Mid Electric</h2>
            </div>

            <section className="mt-[38px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Would you recommend this product?</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className="flex h-[56px] items-center justify-center gap-3 rounded-[14px] border border-[#dbe2ea] text-[18px] text-[#102749]">
                  <span className="text-[24px]">Love it</span>
                  <span>Yes</span>
                </button>
                <button className="flex h-[56px] items-center justify-center gap-3 rounded-[14px] border border-[#dbe2ea] text-[18px] text-[#102749]">
                  <span className="text-[24px]">Not for me</span>
                  <span>No</span>
                </button>
              </div>
            </section>

            <section className="mt-[38px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">How would you describe the fit?</h3>
              <div className="mt-4">
                <div className="flex items-center justify-between text-[16px] text-[#71809a]">
                  <span>Too tight</span>
                  <span>Perfect</span>
                  <span>Too loose</span>
                </div>
                <div className="relative mt-5 h-[34px]">
                  <div className="absolute left-[12px] right-[12px] top-1/2 h-px -translate-y-1/2 bg-[#dbe2ea]" />
                  <div className="grid grid-cols-5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className="mx-auto h-[26px] w-[26px] rounded-full border border-[#dbe2ea] bg-white" />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-[38px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Overall rating</h3>
              <RatingBoxes />
            </section>

            <section className="mt-[38px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">How would you rate the comfort?</h3>
              <RatingBoxes />
            </section>

            <section className="mt-[40px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Add a headline</h3>
              <input
                type="text"
                placeholder="What&apos;s most important to know?"
                className="mt-4 h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
            </section>

            <section className="mt-[40px]">
              <div className="flex items-center justify-between">
                <h3 className="text-[18px] font-semibold text-[#102749]">Add a review</h3>
                <button className="flex items-center gap-2 text-[16px] text-[#71809a]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#9ca8bb] text-[11px]">?</span>
                  <span className="border-b border-[#9ca8bb] pb-[1px]">Tips</span>
                </button>
              </div>
              <textarea
                placeholder="What did you like or dislike? What did you use this product for?"
                className="mt-4 h-[150px] w-full rounded-[14px] border border-[#dbe2ea] px-5 py-4 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
            </section>

            <section className="mt-[40px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Add a photo or video</h3>
              <div className="mt-4 flex gap-3">
                <button className="flex h-[98px] w-[98px] items-center justify-center rounded-[18px] border border-dashed border-[#cfd6e0] text-[#90a0b7]">
                  <ImagePlus className="h-7 w-7 stroke-[1.8]" />
                </button>
                <button className="flex h-[98px] w-[98px] items-center justify-center rounded-[18px] border border-dashed border-[#cfd6e0] text-[#90a0b7]">
                  <Plus className="h-7 w-7 stroke-[1.8]" />
                </button>
              </div>
              <p className="mt-4 text-[16px] leading-[1.5] text-[#71809a]">
                Shoppers find images and videos more helpful than text alone.
              </p>
            </section>

            <section className="mt-[40px]">
              <div className="flex items-center justify-between">
                <h3 className="text-[18px] font-semibold text-[#102749]">Your information</h3>
                <button className="flex items-center gap-2 text-[16px] text-[#71809a]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#9ca8bb] text-[11px]">?</span>
                  <span className="border-b border-[#9ca8bb] pb-[1px]">Tips</span>
                </button>
              </div>
              <input
                type="text"
                placeholder="Nickname"
                className="mt-4 h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
            </section>

            <section className="mt-[38px]">
              <h3 className="text-[18px] font-semibold text-[#102749]">Email</h3>
              <input
                type="email"
                placeholder="example@site.so"
                className="mt-4 h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
              <p className="mt-4 text-[16px] leading-[1.5] text-[#71809a]">
                We will use your email address to follow-up on account issues, and for no other purpose.
              </p>
            </section>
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




