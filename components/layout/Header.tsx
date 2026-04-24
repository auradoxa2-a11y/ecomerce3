import Image from "next/image";
import Link from "next/link";
import { ChevronDown, CircleDot, Heart, Search, ShoppingBag, User } from "lucide-react";
import type { ReactNode } from "react";

const defaultNavItems = [
  { label: "Pages", href: "/" },
  { label: "Men", href: "/listing-grid" },
  { label: "Women", href: "/categories" },
  { label: "Kids", href: "/categories-with-sidebar" },
  { label: "Home", href: "/" },
  { label: "Sales", href: "/listing-grid-with-sidebar" },
];

type SiteHeaderVariant = "storefront" | "minimal" | "topbar";
type ProfileMode = "avatar" | "icon" | "none";

export type SiteHeaderProps = {
  variant?: SiteHeaderVariant;
  navItems?: Array<{ label: string; href: string }>;
  maxWidthClassName?: string;
  outerClassName?: string;
  innerClassName?: string;
  borderClassName?: string;
  profileMode?: ProfileMode;
  showSearch?: boolean;
  showWishlist?: boolean;
  showCart?: boolean;
  showCounts?: boolean;
  rightSlot?: ReactNode;
};

function BrandMark() {
  return (
    <Link href="/" className="flex w-[140px] items-start gap-1 pt-2 text-[#102749]">
      <ChevronDown className="mt-2 h-5 w-5 stroke-[1.8]" />
      <CircleDot className="-mt-1 h-5 w-5 fill-[#5c64ff] text-[#5c64ff]" />
    </Link>
  );
}

export function SiteHeader({
  variant = "storefront",
  navItems = defaultNavItems,
  maxWidthClassName = "max-w-[1620px]",
  outerClassName = "pt-4",
  innerClassName,
  borderClassName,
  profileMode = "avatar",
  showSearch = true,
  showWishlist = true,
  showCart = true,
  showCounts = true,
  rightSlot,
}: SiteHeaderProps) {
  if (variant === "minimal") {
    return (
      <header className={borderClassName ?? "border-b border-[#edf1f6]"}>
        <div className={`mx-auto flex h-[74px] ${maxWidthClassName} items-center justify-start px-10 ${innerClassName ?? ""}`}>
          <BrandMark />
        </div>
      </header>
    );
  }

  if (variant === "topbar") {
    return (
      <header className={borderClassName ?? "border-b border-[#e7ebf0]"}>
        <div className={`mx-auto flex h-[72px] ${maxWidthClassName} items-start justify-between px-10 pt-3 ${innerClassName ?? ""}`}>
          <BrandMark />
          {rightSlot}
        </div>
      </header>
    );
  }

  return (
    <div className={`mx-auto ${maxWidthClassName} px-10 ${outerClassName}`}>
      <header className={`flex h-[92px] items-start justify-between ${innerClassName ?? ""}`}>
        <BrandMark />

        <nav className="flex items-center gap-[54px] pt-3 text-[16px] font-normal">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-[#0f1d3b]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex w-[164px] items-center justify-end gap-7 pt-2 text-[#0f1d3b]">
          {showSearch ? (
            <Link href="/listing-grid" aria-label="Search products">
              <Search className="h-5 w-5 stroke-[1.9]" />
            </Link>
          ) : null}

          {showWishlist ? (
            <Link href="/favorites" aria-label="Favorites" className="relative">
              <Heart className="h-5 w-5 stroke-[1.9]" />
              {showCounts ? (
                <span className="absolute -right-3 -top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#121d34] px-1 text-[11px] font-medium text-white">
                  2
                </span>
              ) : null}
            </Link>
          ) : null}

          {showCart ? (
            <Link href="/cart" aria-label="Shopping bag" className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.9]" />
              {showCounts ? (
                <span className="absolute -right-3 -top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#121d34] px-1 text-[11px] font-medium text-white">
                  3
                </span>
              ) : null}
            </Link>
          ) : null}

          {profileMode === "avatar" ? (
            <Link href="/account" aria-label="Account">
              <Image
                src="/images/img10.webp"
                alt="Profile"
                width={38}
                height={38}
                className="h-[38px] w-[38px] rounded-full object-cover"
              />
            </Link>
          ) : null}

          {profileMode === "icon" ? (
            <Link href="/account" aria-label="Account">
              <User className="h-5 w-5 stroke-[1.9]" />
            </Link>
          ) : null}
        </div>
      </header>
    </div>
  );
}

export default SiteHeader;

