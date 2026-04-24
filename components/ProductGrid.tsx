'use client';

import Image from 'next/image';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <Link key={product.id} href={`/product/${product.id}`}>
          <article className="group cursor-pointer overflow-hidden rounded-lg">
            <div className="relative overflow-hidden bg-neutral-100">
              <Image
                src={product.image}
                alt={product.name}
                width={300}
                height={300}
                className="h-[250px] w-full object-cover transition group-hover:scale-105"
              />
            </div>
            <div className="mt-3 space-y-1">
              <h3 className="text-sm font-medium text-neutral-900 line-clamp-2">
                {product.name}
              </h3>
              <p className="text-sm font-semibold text-neutral-900">
                ${product.price.toFixed(2)}
              </p>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}
