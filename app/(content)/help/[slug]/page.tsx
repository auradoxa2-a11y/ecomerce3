import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const articles: Record<string, { title: string; intro: string; sections: string[] }> = {
  "orders-and-tracking": {
    title: "Orders and tracking",
    intro: "Everything you need to locate an order, confirm delivery timing, and understand status updates.",
    sections: [
      "Use your order number and email address from the confirmation message to check progress from the tracking flow.",
      "If a carrier update pauses, give the courier one business day to refresh before requesting support through the help center.",
      "For split shipments, each package can move at a different speed while staying tied to the same storefront order.",
    ],
  },
  "returns-and-exchanges": {
    title: "Returns and exchanges",
    intro: "Guidance for eligibility windows, packaging expectations, and size or color changes after purchase.",
    sections: [
      "Start returns from your account history when possible so order information and product details stay attached.",
      "Keep original packaging for faster processing and clearer product identification once the parcel is received.",
      "Exchange availability depends on current stock, so unavailable sizes may convert to a standard refund instead.",
    ],
  },
  "payments-and-security": {
    title: "Payments and security",
    intro: "How payment methods, refunds, and encrypted checkout handling work in the storefront.",
    sections: [
      "Checkout uses encrypted payment handling and does not expose full payment details back into the storefront UI.",
      "Pending bank authorizations can appear briefly before settling or dropping off according to your provider timeline.",
      "Refund timing depends on the original payment method, with card issuers often taking several business days to post.",
    ],
  },
};

function formatSlug(slug: string) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function Page({ params }: { params: { slug: string } }) {
  const article = articles[params.slug];
  const title = article?.title ?? formatSlug(params.slug);
  const intro =
    article?.intro ??
    "This support article is part of the storefront help system and will continue to grow as content is expanded.";
  const sections =
    article?.sections ?? [
      "Use this page as the canonical destination for help content linked from the storefront footer and support flows.",
      "If you reached this article from a checkout or account page, the surrounding route structure is now using the canonical content route group.",
    ];

  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <SiteHeader maxWidthClassName="max-w-[1660px]" />

      <main className="mx-auto max-w-[980px] px-10 pb-24 pt-16">
        <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#71809a]">Help article</p>
        <h1 className="mt-4 text-[44px] font-semibold tracking-[-0.04em] text-[#102749]">{title}</h1>
        <p className="mt-6 text-[18px] leading-[1.7] text-[#64748d]">{intro}</p>

        <div className="mt-10 space-y-5">
          {sections.map((section) => (
            <section
              key={section}
              className="rounded-[24px] border border-[#e6ebf2] p-7 text-[18px] leading-[1.7] text-[#64748d]"
            >
              {section}
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}




