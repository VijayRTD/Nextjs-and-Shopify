import { NextResponse } from "next/server";

const SHOPIFY_API_VERSION = "2024-01";

export async function POST(req: Request) {
  const { cartId } = await req.json();

  const domain = process.env.SHOPIFY_STORE_DOMAIN!;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;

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
          query getCart($cartId: ID!) {
            cart(id: $cartId) {
              id
              totalQuantity
              lines(first: 10) {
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
          }
        `,
        variables: { cartId },
      }),
    }
  );

  const json = await res.json();

  return NextResponse.json(json.data?.cart || null);
}
