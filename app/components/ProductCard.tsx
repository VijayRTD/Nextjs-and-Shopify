"use client";

import { useState } from "react";
import Link from "next/link";
import AddToCartButton from "@/app/components/AddToCartButton";

type Variant = {
  id: string;
  title: string;
  price: string;
};

type Product = {
  id: string;
  title: string;
  handle: string;
  description: string;
  image?: string;
  variants?: Variant[];
};

export default function ProductCard({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants?.[0]?.id || ""
  );

  return (
    <div className="bg-white rounded-xl shadow-md p-5 flex flex-col">
      {/* Product Image */}
      {product.image && (
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-56 object-cover rounded-lg mb-4"
        />
      )}

      {/* Title */}
      <h3 className="text-lg font-semibold mb-2">
        <Link
          href={`/product/${product.handle}`}
          className="text-blue-600 hover:underline"
        >
          {product.title}
        </Link>
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 flex-grow">
        {product.description?.slice(0, 80)}...
      </p>

      {/* Variant Dropdown + Add To Cart */}
      {product.variants && product.variants.length > 0 && (
        <>
          <select
            className="border p-2 mb-3 rounded"
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
          >
            {product.variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.title} - ₹{variant.price}
              </option>
            ))}
          </select>

          {selectedVariant && (
            <AddToCartButton variantId={selectedVariant} />
          )}
        </>
      )}

      {/* View Product Button */}
      <Link
        href={`/product/${product.handle}`}
        className="mt-3 text-center border border-black py-2 rounded hover:bg-black hover:text-white transition"
      >
        View Product
      </Link>
    </div>
  );
}