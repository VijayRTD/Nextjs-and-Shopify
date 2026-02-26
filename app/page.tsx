import Link from "next/link";
import { getProducts } from "@/lib/shopify";
import AddToCartButton from "@/app/components/AddToCartButton";
import EffectSlider from "@/app/components/EffectSlider";
import ProductCarousel from "@/app/components/ProductCarousel";

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <div className="w-full">
        <EffectSlider />
      </div>

      {/* 🔥 Products Section */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product: any) => (
            <div
              key={product.id}
              className="bg-white rounded-xl productshadow p-5 flex flex-col"
            >
              {product.image && (
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-56 object-cover rounded-lg mb-4"
                />
              )}

              <h3 className="text-lg font-semibold mb-2">
                <Link
                  href={`/product/${product.handle}`}
                  className="text-blue-600 hover:underline"
                >
                  {product.title}
                </Link>
              </h3>

              <p className="text-gray-600 text-sm mb-4 flex-grow">
                {product.description?.slice(0, 80)}...
              </p>

              {product.variantId && (
                <AddToCartButton variantId={product.variantId} />
              )}
            </div>
          ))}
        </div>
      </div>
      <ProductCarousel products={products} />
    </>
  );
}
