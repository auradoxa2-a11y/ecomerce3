import Link from "next/link";
import { CreditCard, Gift, Sparkles } from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const perks = [
  {
    title: "Send instantly",
    description: "Deliver a digital card by email for birthdays, thank-yous, and last-minute celebrations.",
    icon: Sparkles,
  },
  {
    title: "Flexible balance",
    description: "Cards can be applied across footwear, apparel, and accessories in one checkout flow.",
    icon: CreditCard,
  },
  {
    title: "Easy to share",
    description: "Gift cards live in the account area so customers can resend details or copy the code anytime.",
    icon: Gift,
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <SiteHeader maxWidthClassName="max-w-[1660px]" />

      <main className="mx-auto max-w-[1660px] px-10 pb-24 pt-16">
        <section className="rounded-[28px] bg-[#f4f7fb] px-10 py-12">
          <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#71809a]">Account</p>
          <h1 className="mt-4 text-[44px] font-semibold tracking-[-0.04em] text-[#102749]">Gift cards</h1>
          <p className="mt-5 max-w-[760px] text-[18px] leading-[1.6] text-[#64748d]">
            Send a digital Preline Shop gift card in minutes and let the recipient choose their perfect pair,
            layer, or everyday staple.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/account"
              className="inline-flex h-[54px] items-center justify-center rounded-[14px] bg-[#102749] px-6 text-[16px] font-semibold text-white"
            >
              Back to account
            </Link>
            <Link
              href="/help/about-topic"
              className="inline-flex h-[54px] items-center justify-center rounded-[14px] border border-[#dbe2ea] px-6 text-[16px] font-semibold text-[#102749]"
            >
              Learn how gift cards work
            </Link>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <article key={perk.title} className="rounded-[24px] border border-[#e6ebf2] p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f7fb] text-[#102749]">
                  <Icon className="h-6 w-6 stroke-[1.8]" />
                </div>
                <h2 className="mt-6 text-[22px] font-semibold tracking-[-0.03em] text-[#102749]">{perk.title}</h2>
                <p className="mt-4 text-[17px] leading-[1.65] text-[#64748d]">{perk.description}</p>
              </article>
            );
          })}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}




