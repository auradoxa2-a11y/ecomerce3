import Link from "next/link";
import { ArrowRight, PackageSearch, RotateCcw, ShieldCheck } from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const topics = [
  {
    slug: "orders-and-tracking",
    title: "Orders and tracking",
    description: "Check order progress, delivery timing, and what to do if you cannot find your confirmation.",
    icon: PackageSearch,
  },
  {
    slug: "returns-and-exchanges",
    title: "Returns and exchanges",
    description: "Review eligibility windows, return steps, and how exchanges work for size changes.",
    icon: RotateCcw,
  },
  {
    slug: "payments-and-security",
    title: "Payments and security",
    description: "Learn how checkout security, refunds, and payment methods are handled across the storefront.",
    icon: ShieldCheck,
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <SiteHeader maxWidthClassName="max-w-[1660px]" />

      <main className="mx-auto max-w-[1660px] px-10 pb-24 pt-16">
        <section className="max-w-[860px]">
          <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#71809a]">Support</p>
          <h1 className="mt-4 text-[48px] font-semibold tracking-[-0.04em] text-[#102749]">Help center</h1>
          <p className="mt-5 text-[18px] leading-[1.65] text-[#64748d]">
            Find answers for orders, returns, checkout questions, and account management without leaving the store
            experience.
          </p>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link
                key={topic.slug}
                href={`/help/${topic.slug}`}
                className="group rounded-[24px] border border-[#e6ebf2] p-8 transition hover:border-[#cfd8e5] hover:shadow-[0_18px_40px_rgba(16,39,73,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f7fb] text-[#102749]">
                  <Icon className="h-6 w-6 stroke-[1.8]" />
                </div>
                <h2 className="mt-6 text-[22px] font-semibold tracking-[-0.03em] text-[#102749]">{topic.title}</h2>
                <p className="mt-4 text-[17px] leading-[1.65] text-[#64748d]">{topic.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[16px] font-semibold text-[#102749]">
                  Read more
                  <ArrowRight className="h-4 w-4 stroke-[2]" />
                </span>
              </Link>
            );
          })}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}




