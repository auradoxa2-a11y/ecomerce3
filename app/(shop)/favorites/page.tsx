import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import SiteFooter from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/Header";

const favoriteItems = [
  {
    title: "Everyday Solid Black T-Shirt",
    category: "Men's T-Shirts",
    oldPrice: "$60",
    price: "$40",
    image: "/products/cotton-tshirt.jpg",
    trending: true,
    rating: 4.5,
    reviews: 99,
  },
  {
    title: "Nike Air Force 1",
    category: "Nike Air Force",
    oldPrice: "$139",
    price: "$130",
    image: "/products/nike-air-force-1.jpg",
    rating: 5,
    reviews: 2,
  },
];

function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;

  return (
    <div className="mt-4 flex items-center gap-2 text-[#25324b]">
      <div className="flex items-center text-[20px] leading-none">
        {Array.from({ length: 5 }).map((_, index) => {
          if (index < fullStars) return <span key={index}>★</span>;
          if (index === fullStars && halfStar) return <span key={index}>☆</span>;
          return <span key={index}>☆</span>;
        })}
      </div>
      <span className="text-[16px] text-[#4f5f79]">({reviews})</span>
    </div>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1620px] px-10 pt-4">
        <SiteHeader maxWidthClassName="max-w-[1620px]" outerClassName="" profileMode="icon" />
      </div>

      <main className="border-b border-[#e7ebf0]">
        <div className="mx-auto max-w-[1620px] px-10 pb-[102px] pt-[88px]">
          <section className="text-center">
            <h1 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Favorites</h1>
            <p className="mx-auto mt-5 max-w-[560px] text-[18px] leading-[1.45] text-[#71809a]">
              So that you can access your favorites later please log in or create{" "}
              <Link href="/" className="border-b border-[#71809a] pb-[1px]">
                account
              </Link>
            </p>
          </section>

          <section className="mx-auto mt-[52px] grid max-w-[560px] grid-cols-2 gap-[26px]">
            {favoriteItems.map((item) => (
              <article key={item.title}>
                <div className="relative h-[372px] overflow-hidden rounded-[18px] bg-[#f4f4f5]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />

                  {item.trending ? (
                    <span className="absolute left-[12px] top-[12px] rounded-full bg-white px-4 py-[6px] text-[16px] font-medium text-[#102749]">
                      🔥 Trending
                    </span>
                  ) : null}

                  <button className="absolute right-[10px] top-[10px] flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1c273f]">
                    <Heart className="h-5 w-5 fill-[#1c273f] stroke-[1.8]" />
                  </button>
                </div>

                <h2 className="mt-5 text-[18px] font-medium text-[#102749]">{item.title}</h2>
                <p className="mt-3 text-[16px] text-[#71809a]">{item.category}</p>
                <div className="mt-[6px] flex items-center gap-2 text-[16px]">
                  <span className="text-[#71809a] line-through">{item.oldPrice}</span>
                  <span className="text-[#ff3b30]">{item.price}</span>
                </div>
                <Rating rating={item.rating} reviews={item.reviews} />
              </article>
            ))}
          </section>
        </div>
      </main>

      <SiteFooter maxWidthClassName="max-w-[1620px]" />
    </div>
  );
}




