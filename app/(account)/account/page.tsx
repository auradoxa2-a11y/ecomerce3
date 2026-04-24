import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Gift,
  Mail,
  MapPin,
  RotateCcw,
  ShoppingBag,
  User,
  WalletCards,
} from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const accountCards = [
  {
    title: "Personal Info",
    description: "Update your details, email preferences or password",
    icon: User,
    href: "/account/personal-info",
  },
  {
    title: "My Orders",
    description: "Check the status of your orders or see past orders",
    icon: ShoppingBag,
    href: "/account/my-orders",
  },
  {
    title: "Addresses",
    description: "Manage your billing & shipping addresses",
    icon: MapPin,
    href: "/account/addresses",
  },
  {
    title: "Payment",
    description: "Manage credit cards",
    icon: WalletCards,
    href: "/account/payment",
    badge: "Attention needed",
  },
  {
    title: "Email Newsletter",
    description: "Select which emails you want to receive from us",
    icon: Mail,
    href: "/account/email-newsletter",
  },
  {
    title: "Gift Cards",
    description: "View balance or redeem a card, and purchase a new Gift Card",
    icon: Gift,
    href: "/account/gift-cards",
  },
  {
    title: "Returns & Refunds",
    description: "Manage your returns and refunds",
    icon: RotateCcw,
    href: "/account/returns-and-refunds",
  },
];

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1382px] px-10 pb-[92px] pt-4">
        <SiteHeader maxWidthClassName="max-w-[1382px]" outerClassName="" />

        <main className="pt-[66px]">
          <section className="flex items-start justify-between">
            <div>
              <h1 className="text-[48px] font-semibold tracking-[-0.04em] text-[#102749]">Account</h1>
              <div className="mt-7 flex items-center gap-6">
                <Image
                  src="/images/img10.webp"
                  alt="James Collins"
                  width={60}
                  height={60}
                  className="h-[60px] w-[60px] rounded-full object-cover"
                />
                <div>
                  <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-[#102749]">James Collins</h2>
                  <p className="mt-2 text-[17px] text-[#71809a]">jamescollins@site.so</p>
                </div>
              </div>
            </div>

            <Link href="/" className="mt-[66px] border-b border-[#102749] pb-[1px] text-[17px] font-semibold text-[#102749]">
              Logout
            </Link>
          </section>

          <section className="mt-[44px] grid grid-cols-3 gap-[24px]">
            {accountCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className={`relative rounded-[18px] border border-[#dbe2ea] bg-white px-[30px] pb-[28px] pt-[28px] ${
                    index === 6 ? "col-span-1" : ""
                  }`}
                >
                  {card.badge ? (
                    <span className="absolute right-[14px] top-[12px] rounded-full border border-[#ffb8b8] bg-[#fff1f1] px-[10px] py-[3px] text-[12px] font-medium text-[#db3b3b]">
                      {card.badge}
                    </span>
                  ) : null}
                  <Icon className="h-8 w-8 stroke-[1.8] text-[#2b3950]" />
                  <h3 className="mt-[26px] text-[22px] font-medium tracking-[-0.03em] text-[#102749]">{card.title}</h3>
                  <p className="mt-3 max-w-[290px] text-[17px] leading-[1.45] text-[#71809a]">{card.description}</p>
                </Link>
              );
            })}
          </section>

          <section className="mt-[52px] flex items-start justify-between">
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#102749]">Need assistance?</h3>
              <p className="mt-4 max-w-[280px] text-[17px] leading-[1.45] text-[#71809a]">
                Ask our customer service
                <br />
                Mon to Sun, 5 am to 8 pm PT
              </p>
            </div>

            <Link href="/" className="mt-[30px] flex items-center gap-3 border-b border-[#102749] pb-[1px] text-[17px] font-medium text-[#102749]">
              <span>Contact us</span>
              <ChevronRight className="h-5 w-5 stroke-[1.9]" />
            </Link>
          </section>
        </main>
      </div>

      <SiteFooter maxWidthClassName="max-w-[1382px]" paddingXClassName="px-10" />
    </div>
  );
}




