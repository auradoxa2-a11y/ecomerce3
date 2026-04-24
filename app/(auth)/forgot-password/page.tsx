import Link from "next/link";
import { ChevronDown, CircleDot, Moon } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <header className="border-b border-[#edf1f6]">
        <div className="mx-auto flex h-[71px] max-w-[1660px] items-center justify-start px-10">
          <div className="flex w-[140px] items-start gap-2 text-[#102749]">
            <ChevronDown className="h-5 w-5 stroke-[1.8]" />
            <CircleDot className="-mt-3 h-5 w-5 fill-[#5c64ff] text-[#5c64ff]" />
          </div>
        </div>
      </header>

      <main className="mx-auto flex min-h-[700px] max-w-[1660px] justify-center px-10 pt-[102px]">
        <div className="w-full max-w-[480px] text-center">
          <h1 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Reset password</h1>
          <p className="mt-4 text-[18px] leading-[1.45] text-[#71809a]">
            We&apos;ll send you a link to reset your password.
          </p>

          <input
            type="email"
            placeholder="Email"
            className="mt-[42px] h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
          />

          <p className="mt-[96px] text-[16px] text-[#71809a]">
            You didn&apos;t forget your password?{" "}
            <Link href="/" className="border-b border-[#71809a] pb-[1px]">
              Log in
            </Link>
          </p>
        </div>
      </main>

      <footer className="border-t border-[#edf1f6]">
        <div className="mx-auto flex h-[78px] max-w-[1660px] items-center justify-center gap-5 px-10 text-[15px] text-[#6a7690]">
          <span>&copy; 2026 Preline Labs.</span>
          <span>&bull;</span>
          <Link href="/help/about-topic">Terms</Link>
          <span>&bull;</span>
          <Link href="/help">Privacy</Link>
          <span>&bull;</span>
          <Link href="/help/about-topic">Your Privacy Choices</Link>
          <span>&bull;</span>
          <Moon className="h-5 w-5 stroke-[1.8]" />
        </div>
      </footer>
    </div>
  );
}




