import { shopifyFetch } from "@/lib/shopify";

export async function POST(req: Request) {
  const { variantId } = await req.json();

  const data = await shopifyFetch<any>({
    query: `
      mutation cartCreate($variantId: ID!) {
        cartCreate(
          input: {
            lines: [
              {
                quantity: 1
                merchandiseId: $variantId
              }
            ]
          }
        ) {
          cart {
            id
            checkoutUrl
          }
        }
      }
    `,
    variables: {
      variantId,
    },
  });

  return Response.json(data.cartCreate.cart);
}