"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState<any>(null);

  const loadCart = async () => {
    const cartId = localStorage.getItem("cartId");
    if (!cartId) return;

    const res = await fetch("/api/cart/get", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cartId }),
    });

    const data = await res.json();
    setCart(data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  if (!cart || !cart.lines?.edges?.length) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-semibold">
          Your cart is empty
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="space-y-6">
        {cart.lines.edges.map((item: any) => (
          <div
            key={item.node.id}
            className="flex justify-between border-b pb-4"
          >
            <div>
              <h3 className="font-semibold">
                {item.node.merchandise.product.title}
              </h3>
              <p className="text-sm text-gray-600">
                Variant: {item.node.merchandise.title}
              </p>
              <p className="text-sm">
                Quantity: {item.node.quantity}
              </p>

              {/* ✅ REMOVE BUTTON INSIDE MAP */}
              <button
                onClick={async () => {
                  const cartId = localStorage.getItem("cartId");

                  await fetch("/api/cart/remove", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      cartId,
                      lineId: item.node.id,
                    }),
                  });

                  loadCart();
                }}
                className="text-red-600 text-sm mt-2"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-right">
        <h2 className="text-xl font-semibold">
          Total Items: {cart.totalQuantity}
        </h2>
      </div>
    </div>
  );
}
