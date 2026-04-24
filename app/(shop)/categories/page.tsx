import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const quickCategories = [
  { title: "T-Shirts", image: "/classics/shirts.jpg" },
  { title: "Trousers", image: "/classics/trousers.jpg" },
  { title: "Shoes", image: "/classics/sneakers.jpg" },
  { title: "Jackets", image: "/classics/jackets.jpg" },
];

const topCollections = [
  {
    title: "Nike Shoes",
    price: "Starting from $99",
    mainImage: "/collections/nike-shoes-main.jpg",
    sideTop: "/collections/nike-shoes-1.jpg",
    sideBottom: "/collections/nike-shoes-2.jpg",
  },
  {
    title: "Men's Clothing",
    price: "Starting from $39",
    mainImage: "/collections/hoodies-main.jpg",
    sideTop: "/products/solid-white-tshirt.jpg",
    sideBottom: "/collections/hoodies-2.jpg",
  },
  {
    title: "Women's Clothing",
    price: "Starting from $59",
    mainImage: "/collections/jackets-main.jpg",
    sideTop: "/collections/jackets-1.jpg",
    sideBottom: "/collections/jackets-2.jpg",
  },
];

const exploreCards = [
  { title: "New arrivals", cta: "Shop now", image: "/images/img21.webp" },
  { title: "Sales", cta: "Shop now", image: "/images/img58.webp" },
  { title: "Essentials", cta: "Shop now", image: "/images/img52.webp" },
  { title: "Stories", cta: "Learn more", image: "/images/img49.webp" },
];

function AdidasLogo() {
  return (
    <svg viewBox="0 0 140 56" className="h-10 w-28 fill-[#172744]" aria-hidden="true">
      <path d="M18 44 35 34 19 7 4 16Zm24-13 17-10L42 0 27 10Zm25-13 17-10L69 0 53 9Z" />
    </svg>
  );
}

function NikeLogo() {
  return (
    <svg viewBox="0 0 160 60" className="h-10 w-24 fill-[#172744]" aria-hidden="true">
      <path d="M22 39c15-13 35-22 111-31-31 15-56 30-85 46-16 9-31 3-26-15Z" />
    </svg>
  );
}

function NewBalanceLogo() {
  return (
    <div className="flex h-10 w-28 items-center justify-center text-[#172744]">
      <div className="text-center leading-none">
        <div className="text-[30px] font-black tracking-[-0.08em]">NB</div>
        <div className="-mt-1 text-[10px] font-semibold uppercase tracking-[0.06em]">new balance</div>
      </div>
    </div>
  );
}

function NorthFaceLogo() {
  return (
    <div className="flex h-10 w-28 items-center justify-center text-[#172744]">
      <div className="text-center text-[11px] font-black uppercase leading-[0.95] tracking-[0.06em]">
        <div>The North</div>
        <div>Face</div>
      </div>
    </div>
  );
}

function PumaLogo() {
  return (
    <svg viewBox="0 0 120 50" className="h-10 w-24 fill-[#172744]" aria-hidden="true">
      <path d="M25 34c11-1 18-9 23-16 9 1 17 2 26 0l6 6c4 0 8-1 12-4-3 6-8 10-16 12-8 2-16 2-24 1l-8 8-6-2 2-7c-6 2-11 3-15 2Z" />
    </svg>
  );
}

function HMLogo() {
  return (
    <div className="flex h-10 w-24 items-center justify-center text-[34px] font-black italic leading-none tracking-[-0.08em] text-[#172744]">
      H&amp;M
    </div>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1382px] px-10 pb-24 pt-4">
        <SiteHeader maxWidthClassName="max-w-[1382px]" outerClassName="" />

        <section className="px-0 pb-0 pt-[28px]">
          <div className="relative overflow-hidden rounded-[16px]">
            <Image
              src="/hero/summer-sale.jpg"
              alt="Summer sale"
              width={1302}
              height={509}
              className="h-[480px] w-full object-cover"
              priority
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <p className="mb-6 text-[20px] font-normal tracking-[-0.02em]">SUMMER SALE</p>
              <h1 className="mb-9 text-[62px] font-semibold leading-none tracking-[-0.045em]">Up to 50% off</h1>
              <div className="flex items-center gap-8 text-[20px]">
                <Link href="/" className="border-b border-white pb-[1px]">
                  Shop men
                </Link>
                <Link href="/" className="border-b border-white pb-[1px]">
                  Shop women
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="px-0 pb-0 pt-[92px]">
          <div className="flex items-start justify-center gap-[28px]">
            {quickCategories.map((item) => (
              <div key={item.title} className="w-[118px] text-center">
                <div className="mx-auto h-[118px] w-[118px] overflow-hidden rounded-full">
                  <Image src={item.image} alt={item.title} width={118} height={118} className="h-full w-full object-cover" />
                </div>
                <p className="mt-5 text-[18px] font-normal leading-none text-[#0f1d3b]">{item.title}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-0 pb-0 pt-[108px]">
          <h2 className="mx-auto max-w-[640px] text-center text-[54px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#102749]">
            The better way to shop with Preline top-products
          </h2>

          <div className="mt-[58px] grid grid-cols-3 gap-[26px]">
            {topCollections.map((item) => (
              <article
                key={item.title}
                className="rounded-[18px] border border-[#d9dfe8] bg-white px-[6px] pb-8 pt-[6px] text-center shadow-[0_0_0_1px_rgba(217,223,232,0.12)]"
              >
                <div className="grid h-[392px] grid-cols-[1.62fr_1fr] gap-[6px] overflow-hidden rounded-[14px]">
                  <div className="relative overflow-hidden rounded-[10px]">
                    <Image src={item.mainImage} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="grid gap-[6px]">
                    <div className="relative overflow-hidden rounded-[10px]">
                      <Image src={item.sideTop} alt="" fill className="object-cover" />
                    </div>
                    <div className="relative overflow-hidden rounded-[10px]">
                      <Image src={item.sideBottom} alt="" fill className="object-cover" />
                    </div>
                  </div>
                </div>
                <h3 className="mt-9 text-[24px] font-medium tracking-[-0.03em] text-[#102749]">{item.title}</h3>
                <p className="mt-3 text-[17px] text-[#6e7a90]">{item.price}</p>
                <Link href="/" className="mt-6 inline-block border-b border-[#102749] pb-[1px] text-[17px] text-[#102749]">
                  View all
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="px-0 pb-0 pt-[92px]">
          <div className="grid grid-cols-6 items-center justify-items-center gap-8 py-4">
            <AdidasLogo />
            <NikeLogo />
            <NewBalanceLogo />
            <NorthFaceLogo />
            <PumaLogo />
            <HMLogo />
          </div>
        </section>

        <section className="px-0 pb-0 pt-[118px]">
          <h2 className="text-center text-[54px] font-semibold tracking-[-0.045em] text-[#102749]">Explore more</h2>

          <div className="mt-[58px] grid grid-cols-4 gap-6">
            {exploreCards.map((item) => (
              <article key={item.title} className="text-center">
                <div className="relative h-[285px] overflow-hidden rounded-[16px]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <h3 className="mt-8 text-[24px] font-medium tracking-[-0.03em] text-[#102749]">{item.title}</h3>
                <Link href="/" className="mt-4 inline-block border-b border-[#102749] pb-[1px] text-[17px] text-[#102749]">
                  {item.cta}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>

      <SiteFooter maxWidthClassName="max-w-[1382px]" outerClassName="mt-[78px]" paddingXClassName="px-10" />
    </div>
  );
}




