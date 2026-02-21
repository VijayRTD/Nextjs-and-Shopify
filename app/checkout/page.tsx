"use client";

import { FormEvent } from "react";

export default function CheckoutPage() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Order Placed Successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          placeholder="Address"
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          placeholder="City"
          required
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}
