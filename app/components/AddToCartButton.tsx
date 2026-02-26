"use client";

import { useState } from "react";

export default function AddToCartButton({ variantId }: { variantId: string }) {
  const [loading, setLoading] = useState(false);

  const addToCart = async () => {
    try {
      setLoading(true);

      let cartId = localStorage.getItem("cartId");

      // 1️⃣ Create Cart if not exists
      if (!cartId) {
        const createRes = await fetch("/api/cart/create", {
          method: "POST",
        });

        if (!createRes.ok) {
          throw new Error("Failed to create cart");
        }

        const createData = await createRes.json();
        cartId = createData.cartId;

        if (!cartId) {
          throw new Error("Cart ID not returned");
        }

        localStorage.setItem("cartId", cartId);
      }

      // 2️⃣ Add Item to Cart
      const addRes = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cartId,
          variantId,
          quantity: 1,
        }),
      });
      window.dispatchEvent(new Event("cartUpdated"));
      alert("Added to cart ✅");
      if (!addRes.ok) {
        const errorText = await addRes.text();
        console.error("Add to cart failed:", errorText);
        throw new Error("Failed to add to cart");
      }

    } catch (error) {
      console.error("Cart Error:", error);
      alert("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={addToCart}
      disabled={loading}
      className="bg-black text-white px-5 py-2 rounded-lg hover:opacity-90 transition hover:bg-white hover:text-black hover:border-black border"
    >
      {loading ? "Adding..." : "Add to Cart"}
    </button>
  );
}
