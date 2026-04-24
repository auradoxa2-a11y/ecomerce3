import Link from "next/link";
import { ChevronRight, LocateFixed, Mail, MapPin, Moon } from "lucide-react";

const footerColumns = [
  {
    title: "Help",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/help" },
      { label: "Subscription", href: "/account/email-newsletter" },
      { label: "Order Status", href: "/order-status" },
      { label: "Returns & Exchanges", href: "/account/returns-and-refunds" },
      { label: "Contact Us", href: "/help" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Gift Cards", href: "/account/gift-cards" },
      { label: "Find a Store", href: "/our-stores" },
      { label: "Membership", href: "/account" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Newsroom", href: "/help/about-topic" },
      { label: "New features", href: "/" },
      { label: "Careers", href: "/help/about-topic" },
      { label: "Investors", href: "/help/about-topic" },
      { label: "Purpose", href: "/help/about-topic" },
    ],
  },
];

type SiteFooterVariant = "storefront" | "legal";

export type SiteFooterProps = {
  variant?: SiteFooterVariant;
  maxWidthClassName?: string;
  outerClassName?: string;
  borderClassName?: string;
  paddingXClassName?: string;
  legalHeightClassName?: string;
};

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

export function SiteFooter({
  variant = "storefront",
  maxWidthClassName = "max-w-[1620px]",
  outerClassName = "",
  borderClassName,
  paddingXClassName = "px-[150px]",
  legalHeightClassName = "h-[78px]",
}: SiteFooterProps) {
  if (variant === "legal") {
    return (
      <footer className={borderClassName ?? "border-t border-[#edf1f6]"}>
        <div
          className={`mx-auto flex ${legalHeightClassName} ${maxWidthClassName} items-center justify-center gap-5 px-10 text-[15px] text-[#6a7690]`}
        >
          <span>&copy; 2026 Preline Labs.</span>
          <span>&bull;</span>
          <Link href="/help/about-topic">Terms</Link>
          <span>&bull;</span>
          <Link href="/help">Privacy</Link>
          <span>&bull;</span>
          <Link href="/help/about-topic">Your Privacy Choices</Link>
          <Moon className="h-5 w-5 stroke-[1.8]" />
        </div>
      </footer>
    );
  }

  return (
    <footer className={`${borderClassName ?? "border-t border-[#e7ebf0]"} ${outerClassName}`.trim()}>
      <div className={`mx-auto ${maxWidthClassName} ${paddingXClassName} pb-16 pt-[98px]`}>
        <div className="max-w-[560px]">
          <h3 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Subscribe &amp; get 10% off</h3>
          <div className="mt-6 flex max-w-[562px] gap-[10px]">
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
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="pl-4">
            <div className="space-y-6 text-[17px] text-[#102749]">
              <Link href="/our-stores" className="flex items-center gap-3">
                <MapPin className="h-5 w-5 stroke-[1.9]" />
                <span>Location</span>
                <ChevronRight className="ml-1 h-5 w-5 stroke-[1.9]" />
              </Link>
              <Link href="/our-stores" className="flex items-center gap-3">
                <LocateFixed className="h-5 w-5 stroke-[1.9]" />
                <span>United Kingdom</span>
                <ChevronRight className="ml-1 h-5 w-5 stroke-[1.9]" />
              </Link>
              <Link href="/help" className="flex items-center gap-3">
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
  );
}

export default SiteFooter;

