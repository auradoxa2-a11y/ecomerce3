import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <SiteHeader maxWidthClassName="max-w-[1660px]" />

      <main className="mx-auto max-w-[980px] px-10 pb-24 pt-16">
        <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#71809a]">Policy</p>
        <h1 className="mt-4 text-[44px] font-semibold tracking-[-0.04em] text-[#102749]">About this topic</h1>
        <div className="mt-8 space-y-6 text-[18px] leading-[1.7] text-[#64748d]">
          <p>
            This page collects the legal and support guidance linked throughout the storefront, including privacy,
            communications, and customer support expectations.
          </p>
          <p>
            Use it as the reference point for footer links such as Terms, Your Privacy Choices, and support-related
            company information while fuller policy documents are expanded in the content system.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}




