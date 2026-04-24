import Link from "next/link";
import { ChevronRight, EyeOff, Moon } from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <SiteHeader variant="minimal" maxWidthClassName="max-w-[1660px]" />

      <main className="mx-auto flex max-w-[1660px] justify-center px-10 pb-24 pt-[108px]">
        <div className="w-full max-w-[620px] text-center">
          <section>
            <h1 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Guest checkout</h1>
            <p className="mx-auto mt-4 max-w-[560px] text-[18px] leading-[1.5] text-[#71809a]">
              If you like, you can save your details at the next step to save time on future purchases
            </p>

            <button className="mt-12 flex h-[58px] w-full items-center justify-center gap-3 rounded-[14px] border border-[#dbe2ea] text-[18px] font-semibold text-[#102749]">
              Continue as Guest
              <ChevronRight className="h-4 w-4 stroke-[2]" />
            </button>
          </section>

          <div className="mx-auto my-[70px] h-px w-[140px] bg-[#d7dde6]" />

          <section>
            <h2 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Log In</h2>

            <div className="mt-12 space-y-4 text-left">
              <input
                type="email"
                placeholder="Email"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
              <div className="relative">
                <input
                  type="password"
                  placeholder="Password"
                  className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 pr-14 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
                />
                <EyeOff className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 stroke-[1.8] text-[#98a3b6]" />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-[16px] text-[#71809a]">
              <label className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-[6px] border border-[#cfd5df] bg-white" />
                <span>Remember me</span>
              </label>
              <Link href="/" className="border-b border-[#71809a] pb-[1px]">
                Forgot your password?
              </Link>
            </div>
          </section>

          <section className="mt-[116px]">
            <button className="flex h-[58px] w-full items-center justify-center rounded-[14px] border border-[#dbe2ea] text-[18px] font-semibold text-[#102749]">
              Create account
            </button>
            <p className="mx-auto mt-6 max-w-[590px] text-[18px] leading-[1.45] text-[#71809a]">
              Create your account - save your details to shop more comfortably and track your orders with ease.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#edf1f6]">
        <div className="mx-auto flex h-[78px] max-w-[1660px] items-center justify-center gap-5 px-10 text-[15px] text-[#6a7690]">
          <span>� 2026 Preline Labs.</span>
          <span>�</span>
          <Link href="/help/about-topic">Terms</Link>
          <span>�</span>
          <Link href="/help">Privacy</Link>
          <span>�</span>
          <Link href="/help/about-topic">Your Privacy Choices</Link>
          <Moon className="h-5 w-5 stroke-[1.8]" />
        </div>
      </footer>
    </div>
  );
}




