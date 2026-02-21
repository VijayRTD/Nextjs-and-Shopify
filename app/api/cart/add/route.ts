import { NextResponse } from "next/server";

const SHOPIFY_API_VERSION = "2024-01";

export async function POST(req: Request) {
  const { cartId, variantId, quantity } = await req.json();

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
            mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
              cartLinesAdd(cartId: $cartId, lines: $lines) {
                cart {
                  id
                  totalQuantity
                }
              }
            }
          `,
          variables: {
            cartId,
            lines: [
              {
                merchandiseId: variantId,
                quantity,
              },
            ],
          },
        }),
      }
    );

    const json = await res.json();

    if (json.errors) {
      console.error(json.errors);
      return NextResponse.json({ error: "GraphQL Error" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      cart: json.data.cartLinesAdd.cart,
    });
  } catch (error) {
    console.error("Add error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
