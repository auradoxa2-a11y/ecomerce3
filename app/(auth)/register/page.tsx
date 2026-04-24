import Link from "next/link";
import { CalendarDays, ChevronDown, CircleDot, EyeOff, Moon } from "lucide-react";

const passwordChecks = [
  "Minimum 8 characters",
  "Contain lowercase",
  "Contain uppercase",
  "Contain numbers",
  "Contain special characters: !\"#$%&'()*+,-./:;<=>?@[]^_`{|}~",
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <header className="border-b border-[#edf1f6]">
        <div className="mx-auto flex h-[74px] max-w-[1660px] items-center justify-start px-10">
          <div className="flex w-[140px] items-start gap-2 text-[#102749]">
            <ChevronDown className="h-5 w-5 stroke-[1.8]" />
            <CircleDot className="-mt-3 h-5 w-5 fill-[#5c64ff] text-[#5c64ff]" />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1660px] justify-center px-10 pb-24 pt-[104px]">
        <div className="w-full max-w-[620px]">
          <h1 className="text-center text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">
            Create an account
          </h1>

          <div className="mt-[52px] space-y-4">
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

          <ul className="mt-6 space-y-[14px] text-[16px] leading-none text-[#7b879b]">
            {passwordChecks.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full border border-[#d5dce6] bg-white" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-[30px] h-px w-full bg-[#e8edf3]" />

          <section className="pt-[26px]">
            <h2 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Date of birth</h2>
            <div className="relative mt-5">
              <input
                type="text"
                placeholder="jj/mm/aaaa"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 pr-14 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
              <CalendarDays className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 stroke-[1.8] text-[#98a3b6]" />
            </div>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#71809a]">
              Enter your birthday in the format MM/DD/YYYY. Please note that once registered, your birthday cannot be
              edited.
            </p>
          </section>

          <div className="mt-[26px] h-px w-full bg-[#e8edf3]" />

          <section className="pt-[26px]">
            <h2 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Gender</h2>
            <div className="mt-5 space-y-4 text-[16px] text-[#102749]">
              <label className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full border border-[#cfd5df] bg-white" />
                <span>Female</span>
              </label>
              <label className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full border border-[#cfd5df] bg-white" />
                <span>Male</span>
              </label>
            </div>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#71809a]">
              You can receive item recommendations tailored to your registered information, such as your gender.
            </p>
          </section>

          <div className="mt-[26px] h-px w-full bg-[#e8edf3]" />

          <section className="pt-[26px]">
            <h2 className="max-w-[540px] text-[22px] font-medium leading-[1.35] tracking-[-0.03em] text-[#102749]">
              Subscribe to mailing list to receive $10 off your next online purchase
            </h2>
            <label className="mt-5 flex items-center gap-3 text-[16px] text-[#102749]">
              <span className="h-5 w-5 rounded-[6px] border border-[#cfd5df] bg-white" />
              <span>Email me with news and others</span>
            </label>
          </section>

          <div className="mt-[26px] h-px w-full bg-[#e8edf3]" />

          <section className="pt-[26px]">
            <h2 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Membership agreement</h2>
            <label className="mt-5 flex items-center gap-3 text-[16px] text-[#102749]">
              <span className="h-5 w-5 rounded-[6px] border border-[#cfd5df] bg-white" />
              <span>
                I accept the{" "}
                <Link href="/" className="border-b border-[#102749] pb-[1px]">
                  Terms and Conditions
                </Link>
              </span>
            </label>
          </section>

          <p className="mt-[42px] text-center text-[16px] text-[#71809a]">
            Already have an account?{" "}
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
          <Moon className="h-5 w-5 stroke-[1.8]" />
        </div>
      </footer>
    </div>
  );
}




