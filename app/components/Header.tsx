"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [openCart, setOpenCart] = useState(false);
  const [cart, setCart] = useState<any>(null);

  const loadCart = async () => {
    const cartId = localStorage.getItem("cartId");
    if (!cartId) return;

    const res = await fetch("/api/cart/get", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartId }),
    });

    const data = await res.json();
    setCart(data);
  };

  useEffect(() => {
    loadCart();

    // Reload cart when item added
    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">

        <Link href="/" className="text-2xl font-bold">
          Vijay Store
        </Link>

        <nav className="hidden md:flex gap-8 font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Cart */}
        <div className="relative">
          <button onClick={() => setOpenCart(!openCart)}>
            🛒 {cart?.totalQuantity || 0}
          </button>

          {openCart && (
            <div className="absolute right-0 mt-4 w-80 bg-white shadow-xl rounded-xl p-5 border">
              <h3 className="font-semibold mb-4">Cart</h3>

              {cart?.lines?.edges?.length > 0 ? (
                cart.lines.edges.map((item: any) => (
                  <div key={item.node.id} className="mb-3">
                    <p className="text-sm font-medium">
                      {item.node.merchandise.product.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.node.merchandise.title} × {item.node.quantity}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-600">
                  Your cart is empty.
                </p>
              )}

              <Link href="/cart" onClick={() => setOpenCart(false)} className="block mt-4 bg-black text-white text-center py-2 rounded-lg hover:opacity-90 transition">
              View Cart
            </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
