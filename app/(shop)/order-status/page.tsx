import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Pencil, Printer, Truck } from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const summaryItems = [
  { label: "Status", value: "Order in progress", dot: true },
  { label: "Order number", value: "72813820" },
  { label: "Order date", value: "04/08/2024" },
  { label: "Total", value: "$229" },
];

const priceRows = [
  { label: "Subtotal", value: "$229" },
  { label: "Shipping", value: "Free" },
  { label: "Estimated Tax", value: "$0" },
  { label: "Sale", value: "-$20", muted: true },
];

const products = [
  {
    title: "Nike SB Zoom Blazer Mid Electric",
    price: "$150",
    image: "/products/nike-alphafly-3-electric.jpg",
    color: "White",
    size: "US 10",
    quantity: "1",
  },
  {
    title: "Windrunner",
    price: "$40",
    oldPrice: "$60",
    sale: true,
    image: "/products/white-shirt.jpg",
    color: "Gray",
    size: "M",
    quantity: "1",
  },
  {
    title: "White Jeans",
    price: "$39",
    image: "/products/slim-lyocell-trousers.jpg",
    color: "White",
    size: "M",
    quantity: "1",
  },
];

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <SiteHeader
        variant="topbar"
        maxWidthClassName="max-w-[1620px]"
        rightSlot={
          <Link href="/" className="flex items-center gap-3 pt-[6px] text-[17px] text-[#102749]">
            <span>Continue shopping</span>
            <ChevronRight className="h-5 w-5 stroke-[1.9]" />
          </Link>
        }
      />

      <main className="border-b border-[#e7ebf0]">
        <div className="mx-auto max-w-[1280px] px-10 pb-[96px] pt-[100px]">
          <section className="text-center">
            <h1 className="text-[48px] font-semibold tracking-[-0.04em] text-[#102749]">Order #72813820</h1>
            <p className="mt-4 text-[18px] text-[#71809a]">Confirmed Aug 4</p>
          </section>

          <div className="mt-[52px] rounded-[22px] bg-[#f7f7f8] p-[8px]">
            <div className="rounded-[18px] bg-white">
              <div className="grid grid-cols-4 gap-8 rounded-[18px] bg-[#f3f5f8] px-[30px] py-[24px]">
                {summaryItems.map((item) => (
                  <div key={item.label}>
                    <p className="text-[16px] text-[#71809a]">{item.label}</p>
                    <div className="mt-3 flex items-center gap-3">
                      {item.dot ? <span className="h-3 w-3 rounded-full bg-[#19b751]" /> : null}
                      <p className="text-[17px] font-semibold text-[#102749]">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-[30px] pb-[30px] pt-[24px]">
                <div className="grid grid-cols-[1.1fr_1fr_0.9fr] gap-10">
                  <div>
                    <h2 className="text-[20px] font-semibold text-[#102749]">Shipping address</h2>
                    <div className="mt-4 space-y-[2px] text-[16px] leading-[1.55] text-[#102749]">
                      <p>James Collins</p>
                      <p>280 Suzanne Throughway</p>
                      <p>New York, Breannabury, OR 45801, US</p>
                      <p className="pt-4">+44 000 000 0001</p>
                    </div>

                    <button className="mt-5 flex h-[42px] items-center gap-3 rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                      <Pencil className="h-4 w-4 stroke-[2]" />
                      Change address
                    </button>
                  </div>

                  <div>
                    <h2 className="text-[20px] font-semibold text-[#102749]">Contact details</h2>
                    <p className="mt-4 text-[16px] text-[#102749]">jamescollins@site.so</p>

                    <h2 className="mt-10 text-[20px] font-semibold text-[#102749]">Payment method</h2>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex h-[28px] w-[36px] items-center justify-center rounded-[8px] border border-[#dbe2ea] bg-white">
                        <span className="h-5 w-5 rounded-full bg-[#ea001b] opacity-90" />
                        <span className="-ml-2 h-5 w-5 rounded-full bg-[#ff9900] opacity-90" />
                      </div>
                      <span className="text-[16px] text-[#102749]">MasterCard ���� 4242</span>
                    </div>
                  </div>

                  <div>
                    <div className="space-y-5 text-[16px]">
                      {priceRows.map((row) => (
                        <div key={row.label} className="flex items-center justify-between">
                          <span className="text-[#4f5f79]">{row.label}</span>
                          <span className={row.muted ? "text-[#4f5f79]" : "font-medium text-[#102749]"}>{row.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-end justify-between">
                      <span className="text-[17px] font-semibold text-[#102749]">Total</span>
                      <div className="flex items-end gap-2">
                        <span className="text-[14px] text-[#102749]">USD</span>
                        <span className="text-[18px] font-semibold text-[#102749]">$229</span>
                      </div>
                    </div>

                    <button className="mt-6 ml-auto flex h-[42px] items-center gap-3 rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                      <Printer className="h-4 w-4 stroke-[2]" />
                      View or Print receipt
                    </button>
                  </div>
                </div>

                <div className="mt-[28px] border-t border-[#e1e6ee] pt-[30px]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[16px] text-[#71809a]">
                      <span>Something wrong?</span>
                      <Link href="/" className="flex items-center gap-2 border-b border-[#102749] pb-[1px] font-semibold text-[#102749]">
                        Exchange or return
                        <ChevronRight className="h-4 w-4 stroke-[2]" />
                      </Link>
                    </div>

                    <button className="h-[42px] rounded-[12px] border border-[#f0d9d9] px-4 text-[16px] text-[#ff2f2f]">
                      Cancel order
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#e1e6ee] px-[30px] py-[28px]">
                <div className="flex items-center gap-4 text-[16px] text-[#4f5f79]">
                  <Truck className="h-5 w-5 stroke-[1.8]" />
                  <span>
                    Estimated delivery: <span className="font-semibold text-[#102749]">Wednesday, Aug 7 2024</span>
                  </span>
                </div>
              </div>

              <div className="border-t border-[#e1e6ee] px-[30px] pb-[24px] pt-[30px]">
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <Check className="h-5 w-5 stroke-[2] text-[#102749]" />
                      <span className="text-[17px] text-[#102749]">Order placed</span>
                    </div>
                    <div className="mt-4 h-[8px] rounded-full bg-[#121c33]" />
                  </div>
                  <div>
                    <div className="text-[17px] text-[#102749]">Preparing order</div>
                    <div className="mt-4 h-[8px] rounded-full bg-[#e3e7ed]" />
                  </div>
                  <div>
                    <div className="text-[17px] text-[#9ea7b8]">Shipped</div>
                    <div className="mt-4 h-[8px] rounded-full bg-[#e3e7ed]" />
                  </div>
                  <div>
                    <div className="text-[17px] text-[#9ea7b8]">Delivered</div>
                    <div className="mt-4 h-[8px] rounded-full bg-[#e3e7ed]" />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#e1e6ee] px-[30px]">
                {products.map((product) => (
                  <div key={product.title} className="grid grid-cols-[160px_1fr] gap-8 border-b border-[#e1e6ee] py-[30px] last:border-b-0">
                    <div className="relative h-[200px] overflow-hidden rounded-[18px] bg-[#f4f4f5]">
                      <Image src={product.image} alt={product.title} fill className="object-cover" />
                    </div>

                    <div>
                      <h3 className="text-[18px] font-medium text-[#102749]">{product.title}</h3>
                      <div className="mt-2 flex items-center gap-2 text-[16px]">
                        {product.oldPrice ? <span className="text-[#71809a] line-through">{product.oldPrice}</span> : null}
                        <span className={product.sale ? "text-[#ff2f2f]" : "text-[#102749]"}>{product.price}</span>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-8">
                        <div>
                          <p className="text-[16px] text-[#71809a]">Color</p>
                          <p className="mt-2 text-[16px] text-[#102749]">{product.color}</p>
                        </div>
                        <div>
                          <p className="text-[16px] text-[#71809a]">Size</p>
                          <p className="mt-2 text-[16px] text-[#102749]">{product.size}</p>
                        </div>
                        <div>
                          <p className="text-[16px] text-[#71809a]">Quantity</p>
                          <p className="mt-2 text-[16px] text-[#102749]">{product.quantity}</p>
                        </div>
                      </div>

                      <div className="mt-7 flex gap-3">
                        <button className="h-[38px] rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                          Buy it again
                        </button>
                        <button className="h-[38px] rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                          Write a product review
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter variant="legal" maxWidthClassName="max-w-[1620px]" borderClassName="" />
    </div>
  );
}




