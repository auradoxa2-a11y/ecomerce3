import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
} from "lucide-react";

const steps = [
  { label: "1. Checkout", active: true },
  { label: "2. Review and Pay", active: false },
  { label: "3. Order confirmation", active: false },
];

const orderItems = [
  {
    title: "Nike Air Force 1",
    color: "White",
    size: "M",
    qty: 1,
    price: "$150",
    image: "/products/nike-air-force-1.jpg",
  },
  {
    title: "Camo Blend Jacket",
    color: "Camo",
    size: "M",
    qty: 1,
    price: "$40",
    originalPrice: "$60",
    image: "/products/camo-blend-jacket.jpg",
  },
  {
    title: "Mahabis Classic",
    color: "White",
    size: "M",
    qty: 1,
    price: "$39",
    image: "/images/img21.webp",
  },
];

const shippingMethods = [
  ["2-4 working days", "Free", true],
  ["Sep 29", "$9", false],
  ["Nominated day", "$10", false],
] as const;

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#16284a]">
      <div className="border-b border-[#edf1f6]">
        <div className="mx-auto flex h-[74px] max-w-[1660px] items-center justify-between px-10">
          <div className="flex items-center gap-2 text-[#102749]">
            <ChevronDown className="h-5 w-5 stroke-[1.8]" />
            <CircleDot className="-mt-3 h-5 w-5 fill-[#5c64ff] text-[#5c64ff]" />
          </div>

          <div className="flex items-center gap-5 text-[16px]">
            {steps.map((step, index) => (
              <div key={step.label} className="flex items-center gap-5">
                <span className={step.active ? "font-semibold text-[#102749]" : "text-[#71809a]"}>{step.label}</span>
                {index < steps.length - 1 ? <ChevronRight className="h-4 w-4 stroke-[2] text-[#98a3b6]" /> : null}
              </div>
            ))}
          </div>

          <div className="h-[40px] w-[40px] overflow-hidden rounded-full">
            <Image src="/images/img10.webp" alt="Profile" width={40} height={40} className="h-full w-full object-cover" />
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-[1260px] grid-cols-[1fr_480px] gap-[120px] px-10 pb-20 pt-[52px]">
        <section>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-5">
              <div className="h-[52px] w-[52px] overflow-hidden rounded-full">
                <Image src="/images/img10.webp" alt="Profile" width={52} height={52} className="h-full w-full object-cover" />
              </div>
              <div>
                <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">You are logged in</h1>
                <p className="mt-1 text-[18px] text-[#71809a]">jamescollins@site.so</p>
              </div>
            </div>

            <button className="border-b border-[#102749] pb-[1px] text-[16px] font-medium text-[#102749]">Logout</button>
          </div>

          <div className="mt-12">
            <h2 className="text-[18px] font-semibold text-[#102749]">Contact details</h2>
            <div className="mt-5">
              <input
                type="email"
                defaultValue="jamescollins@site.so"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
              />
            </div>
            <label className="mt-5 flex items-center gap-3 text-[16px] text-[#71809a]">
              <span className="h-5 w-5 rounded-[6px] border border-[#101828] bg-white" />
              <span>Email me with news and others</span>
            </label>
          </div>

          <div className="mt-12 border-t border-[#e7ebf0] pt-12">
            <h2 className="text-[18px] font-semibold text-[#102749]">Shipping address</h2>
            <div className="mt-5 space-y-4">
              <input
                type="text"
                defaultValue="James Collins"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
              />
              <button className="flex h-[56px] w-full items-center justify-between rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749]">
                <span className="flex items-center gap-4">
                  <span className="text-[22px]">🇺🇸</span>
                  <span>United States of America</span>
                </span>
                <ChevronDown className="h-5 w-5 stroke-[2]" />
              </button>
              <input
                type="text"
                defaultValue="280 Suzanne Throughway"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
              />
              <input
                type="text"
                placeholder="Address 2"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
              />
              <input
                type="text"
                defaultValue="New York"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  defaultValue="Breannabury"
                  className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
                />
                <input
                  type="text"
                  defaultValue="OR 45801"
                  className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
                />
              </div>
              <input
                type="text"
                defaultValue="+44 000 000 0001"
                className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none"
              />
              <label className="flex items-center gap-3 pt-1 text-[16px] text-[#71809a]">
                <span className="h-5 w-5 rounded-[6px] border border-[#101828] bg-white" />
                <span>Make this my default address</span>
              </label>
            </div>
          </div>

          <div className="mt-12 border-t border-[#e7ebf0] pt-12">
            <h2 className="text-[18px] font-semibold text-[#102749]">Shipping method</h2>
            <div className="mt-5 space-y-3">
              {shippingMethods.map(([label, price, active]) => (
                <button
                  key={label}
                  className="flex h-[56px] w-full items-center justify-between rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749]"
                >
                  <span className="flex items-center gap-4">
                    <span className={`h-5 w-5 rounded-full border ${active ? "border-[#102749]" : "border-[#d0d6e0]"} bg-white`} />
                    <span>{label}</span>
                  </span>
                  <span className={active ? "font-medium" : "text-[#4d5b75]"}>{price}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <aside>
          <div className="flex items-start justify-between">
            <h2 className="text-[18px] font-semibold text-[#102749]">Order summary</h2>
            <button className="border-b border-[#102749] pb-[1px] text-[16px] text-[#102749]">Edit cart</button>
          </div>

          <div className="mt-8 space-y-6 text-[18px] text-[#102749]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">$229</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span className="font-semibold">Free</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Estimated Tax</span>
              <span className="font-semibold">$0</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Promo code</span>
              <button className="border-b border-[#71809a] pb-[1px] text-[#71809a]">Enter code</button>
            </div>
            <div className="flex items-center justify-between">
              <span>Sale</span>
              <span className="text-[#71809a]">-$20</span>
            </div>
          </div>

          <div className="mt-8 flex items-end justify-between">
            <span className="text-[22px] font-semibold text-[#102749]">Total</span>
            <div className="text-right">
              <div className="text-[18px] text-[#102749]">
                USD <span className="text-[20px] font-semibold">$229</span>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#e7ebf0] pt-10">
            <div className="space-y-7">
              {orderItems.map((item) => (
                <article key={item.title} className="grid grid-cols-[100px_1fr] gap-6">
                  <div className="relative h-[140px] overflow-hidden rounded-[14px] bg-[#f6f7fa]">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#102749]">{item.title}</h3>
                    <div className="mt-2 space-y-1 text-[16px] text-[#71809a]">
                      <p>Color: {item.color}</p>
                      <p>Size: {item.size}</p>
                      <p>Qty: {item.qty}</p>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[16px]">
                      {"originalPrice" in item ? <span className="text-[#8f98a8] line-through">{item.originalPrice}</span> : null}
                      <span className={"originalPrice" in item ? "text-[#ff3b30]" : "font-semibold text-[#102749]"}>{item.price}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <div className="border-t border-[#edf1f6]">
        <div className="mx-auto flex h-[94px] max-w-[1260px] items-center justify-between px-10">
          <button className="flex items-center gap-3 border-b border-[#102749] pb-[2px] text-[16px] text-[#102749]">
            <ChevronLeft className="h-4 w-4 stroke-[2]" />
            Back
          </button>

          <div className="flex items-center gap-2">
            <span className="h-[6px] w-[124px] rounded-full bg-[#111c33]" />
            <span className="h-[6px] w-[124px] rounded-full bg-[#e5e9ef]" />
            <span className="h-[6px] w-[124px] rounded-full bg-[#e5e9ef]" />
          </div>

          <div className="w-[72px]" />
        </div>
      </div>
    </div>
  );
}




