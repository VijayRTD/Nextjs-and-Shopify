import { NextResponse } from "next/server";

const SHOPIFY_API_VERSION = "2024-01";

export async function POST(req: Request) {
  try {
    const { cartId, lineId } = await req.json();

    if (!cartId || !lineId) {
      return NextResponse.json(
        { error: "Missing cartId or lineId" },
        { status: 400 }
      );
    }

    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    if (!domain || !token) {
      return NextResponse.json(
        { error: "Shopify environment variables missing" },
        { status: 500 }
      );
    }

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
            mutation cartLineRemove($cartId: ID!, $lineIds: [ID!]!) {
              cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
                cart {
                  id
                  totalQuantity
                  lines(first: 20) {
                    edges {
                      node {
                        id
                        quantity
                        merchandise {
                          ... on ProductVariant {
                            id
                            title
                            product {
                              title
                            }
                          }
                        }
                      }
                    }
                  }
                }
                userErrors {
                  field
                  message
                }
              }
            }
          `,
          variables: {
            cartId,
            lineIds: [lineId],
          },
        }),
      }
    );

    const json = await res.json();

    if (json.errors) {
      return NextResponse.json(
        { error: json.errors[0].message },
        { status: 500 }
      );
    }

    if (json.data.cartLinesRemove.userErrors.length > 0) {
      return NextResponse.json(
        { error: json.data.cartLinesRemove.userErrors[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json(json.data.cartLinesRemove.cart);
  } catch (error) {
    console.error("Cart Remove Error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
