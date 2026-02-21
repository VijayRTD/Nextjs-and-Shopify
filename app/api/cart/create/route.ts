import { NextResponse } from "next/server";

const SHOPIFY_API_VERSION = "2024-01";

export async function POST() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  try {
    const res = await fetch(
      `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": token!,
        },
        body: JSON.stringify({
          query: `
            mutation {
              cartCreate {
                cart {
                  id
                }
              }
            }
          `,
        }),
      }
    );

    const json = await res.json();

    const cartId = json.data.cartCreate.cart.id;

    return NextResponse.json({ cartId });
  } catch (error) {
    console.error("Cart create error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
