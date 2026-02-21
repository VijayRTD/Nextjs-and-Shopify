import { getCollectionProducts } from "@/lib/shopify";

export default async function CollectionPage({ params }: any) {
  const products = await getCollectionProducts(params.handle);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Collection: {params.handle}
      </h1>

      {products.length === 0 && (
        <p>No products found.</p>
      )}

      <div className="grid grid-cols-3 gap-6">
        {products.map((product: any) => (
          <div key={product.id} className="border p-4 rounded-lg">
            <h3 className="font-semibold mb-2">
              {product.title}
            </h3>
            <p className="text-sm text-gray-600">
              {product.description?.slice(0, 80)}...
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
