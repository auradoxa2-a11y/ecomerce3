import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Clock3,
  Moon,
  Printer,
  ShoppingBag,
  Truck,
} from "lucide-react";

const steps = [
  { label: "1. Checkout", active: false },
  { label: "2. Review and Pay", active: false },
  { label: "3. Order confirmation", active: true },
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

const timeline = [
  { title: "Order placed", subtitle: "5 Feb, 9:03", icon: ShoppingBag },
  { title: "Shipped", icon: Truck },
  { title: "Out for delivery", icon: Clock3 },
  { title: "Delivered", icon: Check },
];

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

      <main className="mx-auto grid max-w-[1260px] grid-cols-[1fr_480px] gap-[120px] px-10 pb-20 pt-[74px]">
        <section>
          <div className="flex items-start gap-5">
            <div className="text-[38px]">🎉</div>
            <h1 className="text-[52px] font-semibold tracking-[-0.05em] text-[#102749]">Order confirmed</h1>
          </div>

          <h2 className="mt-10 text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">Thank you for your order!</h2>
          <p className="mt-4 text-[18px] text-[#71809a]">
            Your order number is <span className="font-semibold text-[#102749]">72813820</span>
          </p>
          <p className="mt-2 text-[18px] text-[#71809a]">
            An order confirmation has been sent to <span className="font-semibold text-[#102749]">jamescollins@site.so</span>
          </p>

          <button className="mt-10 flex h-[58px] items-center gap-3 rounded-[14px] border border-[#dbe2ea] px-6 text-[18px] font-semibold text-[#102749]">
            <Printer className="h-5 w-5 stroke-[2]" />
            Print confirmation
          </button>

          <section className="mt-[112px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">What&apos;s next?</h2>
            <div className="mt-10">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="grid grid-cols-[40px_1fr] gap-5">
                    <div className="flex flex-col items-center">
                      <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#dbe2ea] text-[#102749]">
                        <Icon className="h-5 w-5 stroke-[1.9]" />
                      </div>
                      {index < timeline.length - 1 ? <div className="h-[44px] w-px bg-[#dbe2ea]" /> : null}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-[18px] font-semibold text-[#102749]">{item.title}</h3>
                      {item.subtitle ? <p className="mt-1 text-[16px] text-[#71809a]">{item.subtitle}</p> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-[92px] flex items-end justify-between">
            <div>
              <h3 className="text-[18px] font-semibold text-[#102749]">Need assistance?</h3>
              <p className="mt-4 text-[18px] leading-[1.55] text-[#71809a]">
                Ask our customer service
                <br />
                Mon to Sun, 5 am to 8 pm PT
              </p>
            </div>
            <button className="flex items-center gap-3 border-b border-[#102749] pb-[2px] text-[16px] font-semibold text-[#102749]">
              Contact us
              <ChevronRight className="h-4 w-4 stroke-[2]" />
            </button>
          </section>
        </section>

        <aside>
          <div className="flex items-start justify-between">
            <h2 className="text-[18px] font-semibold text-[#102749]">Your order</h2>
            <div className="flex items-center gap-2 rounded-full border border-[#b6edc7] bg-[#dff7e7] px-4 py-2 text-[18px] font-medium text-[#15753d]">
              <Check className="h-4 w-4 stroke-[2.4]" />
              Paid
            </div>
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
              <span className="font-semibold">$0</span>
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

      <footer className="border-t border-[#edf1f6]">
        <div className="mx-auto flex h-[94px] max-w-[1660px] items-center justify-center gap-5 px-10 text-[15px] text-[#6a7690]">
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




