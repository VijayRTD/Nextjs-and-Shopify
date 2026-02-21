const domain = process.env.SHOPIFY_STORE_DOMAIN!;
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;

const endpoint = `https://${domain}/api/2023-10/graphql.json`;

async function shopifyFetch<T>({
  query,
  variables,
}: {
  query: string;
  variables?: any;
}): Promise<T> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  const json = await res.json();

  if (json.errors) {
    throw new Error(json.errors[0].message);
  }

  return json.data;
}

/* ================================
   MENU
================================ */

export async function getMenu(handle: string = "main-menu") {
  const data = await shopifyFetch<{
    menu: {
      items: {
        id: string;
        title: string;
        url: string;
      }[];
    };
  }>({
    query: `
      query getMenu($handle: String!) {
        menu(handle: $handle) {
          items {
            id
            title
            url
          }
        }
      }
    `,
    variables: { handle },
  });

  return data.menu?.items || [];
}

/* ================================
   GET ALL Collections
================================ */

export async function getCollectionProducts(handle: string) {
  const res = await fetch(
    `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2023-10/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token":
          process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
      },
      body: JSON.stringify({
        query: `
          query {
            collection(handle: "${handle}") {
              products(first: 10) {
                edges {
                  node {
                    id
                    title
                    description
                  }
                }
              }
            }
          }
        `,
      }),
    }
  );

  const json = await res.json();

  return (
    json.data?.collection?.products?.edges.map(
      (edge: any) => edge.node
    ) || []
  );
}



/* ================================
   GET ALL PRODUCTS
================================ */

export async function getProducts() {
  const res = await fetch(
    `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2023-10/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token":
          process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
      },
      body: JSON.stringify({
        query: `
        {
          products(first: 10) {
            edges {
              node {
                id
                title
                description
                handle
                featuredImage {
                  url
                }
                variants(first: 1) {
                  edges {
                    node {
                      id
                    }
                  }
                }
              }
            }
          }
        }
      `,
      }),
      cache: "no-store",
    }
  );

  const json = await res.json();

  if (!json?.data?.products?.edges) {
    console.error("Products data missing:", json);
    return [];
  }

  return json.data.products.edges.map((edge: any) => {
    const node = edge.node;

    return {
      id: node.id,
      title: node.title,
      description: node.description,
      image: node.featuredImage?.url,
      variantId: node.variants?.edges?.[0]?.node?.id ?? null,
      handle: node.handle,
    };
  });
}
