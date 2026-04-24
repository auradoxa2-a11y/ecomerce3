import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  CreditCard,
  Mail,
  MapPinned,
  Truck,
} from "lucide-react";

const steps = [
  { label: "1. Checkout", active: false },
  { label: "2. Review and Pay", active: true },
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

          <div className="flex items-center gap-5 text-[#102749]">
            <ChevronLeft className="h-5 w-5 stroke-[2]" />
            <CreditCard className="h-5 w-5 stroke-[1.9]" />
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-[1260px] grid-cols-[1fr_480px] gap-[120px] px-10 pb-20 pt-[72px]">
        <section>
          <div className="space-y-7">
            <div className="rounded-[16px] border border-[#dbe2ea] p-6">
              <div className="flex items-start justify-between">
                <h2 className="text-[18px] font-semibold text-[#102749]">Contact details</h2>
                <button className="border-b border-[#102749] pb-[1px] text-[16px] text-[#102749]">Edit</button>
              </div>
              <div className="mt-5 flex items-center gap-5 text-[18px] text-[#71809a]">
                <Mail className="h-5 w-5 stroke-[1.9]" />
                <span>jamescollins@site.so</span>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#dbe2ea] p-6">
              <div className="flex items-start justify-between">
                <h2 className="text-[18px] font-semibold text-[#102749]">Shipping address</h2>
                <button className="border-b border-[#102749] pb-[1px] text-[16px] text-[#102749]">Edit</button>
              </div>
              <div className="mt-5 flex items-start gap-5 text-[18px] text-[#71809a]">
                <MapPinned className="mt-1 h-5 w-5 stroke-[1.9]" />
                <div className="space-y-1">
                  <p>James Collins</p>
                  <p>280 Suzanne Throughway</p>
                  <p>New York, Breannabury, OR 45801, US</p>
                </div>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#dbe2ea] p-6">
              <div className="flex items-start justify-between">
                <h2 className="text-[18px] font-semibold text-[#102749]">Shipping method</h2>
                <button className="border-b border-[#102749] pb-[1px] text-[16px] text-[#102749]">Edit</button>
              </div>
              <div className="mt-5 flex items-center gap-5 text-[18px] text-[#71809a]">
                <Truck className="h-5 w-5 stroke-[1.9]" />
                <span>Free, 2-4 working days</span>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#e7ebf0] pt-12">
            <h2 className="text-[18px] font-semibold text-[#102749]">Payment methods</h2>

            <div className="mt-6 flex gap-3">
              <button className="flex h-[50px] min-w-[156px] items-center justify-center gap-3 rounded-[14px] border-2 border-[#102749] bg-white px-5 text-[16px] font-semibold text-[#102749]">
                <CreditCard className="h-4 w-4 stroke-[2]" />
                Card
              </button>
              <button className="flex h-[50px] min-w-[156px] items-center justify-center gap-3 rounded-[14px] border border-[#dbe2ea] bg-white px-5 text-[16px] font-semibold text-[#233a8b]">
                <span className="text-[#1a60b7]">Pay</span>
                <span>Pal</span>
              </button>
              <button className="relative flex h-[50px] min-w-[156px] items-center justify-center gap-3 rounded-[14px] border border-[#dbe2ea] bg-white px-5 text-[16px] font-semibold text-[#9aa3b2]">
                <span className="text-[28px] font-bold">K.</span>
                Klarna
                <span className="absolute -right-2 -top-2 rounded-full border border-[#cfd5df] bg-white px-3 py-[2px] text-[14px] font-medium text-[#71809a]">
                  Soon
                </span>
              </button>
            </div>

            <div className="mt-10">
              <h3 className="text-[18px] font-semibold text-[#102749]">Card details</h3>
              <div className="mt-5 space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Card number"
                    className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 pr-[206px] text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
                  />
                  <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-3">
                    {["VISA", "mc", "AMEX", "DISC"].map((label) => (
                      <span
                        key={label}
                        className="flex h-[24px] min-w-[36px] items-center justify-center rounded-[4px] border border-[#dbe2ea] bg-white px-2 text-[10px] font-bold text-[#102749]"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-[1fr_240px] gap-3">
                  <input
                    type="text"
                    placeholder="Expiration"
                    className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
                  />
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="CVC"
                      className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 pr-12 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
                    />
                    <span className="absolute right-4 top-1/2 flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center rounded-[6px] bg-[#e9edf3] text-[10px] font-semibold text-[#71809a]">
                      123
                    </span>
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Name on card"
                  className="h-[56px] w-full rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#a0abc0]"
                />
              </div>

              <label className="mt-5 flex items-center gap-3 text-[16px] text-[#71809a]">
                <span className="h-5 w-5 rounded-[6px] border border-[#cfd5df] bg-white" />
                <span>Set as default payment method</span>
              </label>
            </div>

            <div className="mt-12 border-t border-[#e7ebf0] pt-12">
              <h3 className="text-[18px] font-semibold text-[#102749]">Billing address</h3>
              <label className="mt-6 flex items-center gap-3 text-[16px] text-[#71809a]">
                <span className="h-5 w-5 rounded-[6px] border border-[#101828] bg-white" />
                <span>Use my shipping address</span>
              </label>
              <div className="mt-4 space-y-1 text-[16px] text-[#71809a]">
                <p>New York, 280 Suzanne Throughway</p>
                <p>Breannabury, OR 45801, US</p>
              </div>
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
            <span className="h-[6px] w-[124px] rounded-full bg-[#111c33]" />
            <span className="h-[6px] w-[124px] rounded-full bg-[#e5e9ef]" />
          </div>

          <div className="w-[72px]" />
        </div>
      </div>
    </div>
  );
}




