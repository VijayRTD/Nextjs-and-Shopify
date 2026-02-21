import AddToCartButton from "@/app/components/AddToCartButton";
import ProductImageGallery from "@/app/components/ProductImageGallery";
import VariantSelector from "@/app/components/VariantSelector";

const SHOPIFY_API_VERSION = "2024-01";

async function getProduct(handle: string) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  if (!domain || !token) {
    console.error("Missing Shopify environment variables");
    return null;
  }

  try {
    const res = await fetch(
      `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": token,
        },
        body: JSON.stringify({
          query: `
            query getProduct($handle: String!) {
              product(handle: $handle) {
                id
                title
                description

                images(first: 10) {
                  edges {
                    node {
                      id
                      url
                    }
                  }
                }

                variants(first: 20) {
                  edges {
                    node {
                      id
                      title
                    }
                  }
                }
              }
            }
          `,
          variables: { handle },
        }),
        cache: "no-store",
      }
    );

    const json = await res.json();

    if (!res.ok || json.errors) {
      console.error(
        "Shopify GraphQL error:",
        JSON.stringify(json.errors, null, 2)
      );
      return null;
    }

    return json.data?.product ?? null;
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

/* ===============================
   PRODUCT PAGE
================================ */

export default async function ProductPage(
  props: {
    params: Promise<{ handle: string }>;
  }
) {
  // Next 15 safe unwrap
  const { handle } = await props.params;

  if (!handle) {
    console.error("Product handle missing in URL");
    return (
      <div className="p-10 text-red-600">
        Product handle missing in URL
      </div>
    );
  }

  const product = await getProduct(handle);

  if (!product) {
    return (
      <div className="p-10 text-red-600">
        Product not found
      </div>
    );
  }

  const images =
    product.images?.edges?.map((edge: any) => ({
      id: edge.node.id,
      url: edge.node.url,
    })) || [];

  const variants =
    product.variants?.edges?.map((edge: any) => ({
      id: edge.node.id,
      title: edge.node.title,
    })) || [];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">
      
      {/* LEFT - IMAGE GALLERY */}
      <ProductImageGallery images={images} />

      {/* RIGHT - DETAILS */}
      <div>
        <h1 className="text-3xl font-bold mb-4">
          {product.title}
        </h1>

        <p className="text-gray-600 mb-6">
          {product.description}
        </p>

        {/* Variant Selector */}
        {variants.length > 0 && (
          <VariantSelector variants={variants} />
        )}

        {/* Add To Cart */}
        {variants.length > 0 && (
          <div className="mt-6">
            <AddToCartButton variantId={variants[0].id} />
          </div>
        )}
      </div>
    </div>
  );
}
