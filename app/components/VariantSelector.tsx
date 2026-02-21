"use client";

interface Variant {
  id: string;
  title: string;
}

export default function VariantSelector({
  variants,
}: {
  variants: Variant[];
}) {
  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-3">Select Variant</h3>

      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            className="px-4 py-2 border rounded-lg hover:bg-black hover:text-white transition"
          >
            {variant.title}
          </button>
        ))}
      </div>
    </div>
  );
}
