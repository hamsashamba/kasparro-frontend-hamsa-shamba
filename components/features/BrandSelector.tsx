"use client";

import { useBrand } from "@/lib/context/BrandContext";

export default function BrandSelector() {
  const { brands, selectedBrand, setSelectedBrandId } = useBrand();

  return (
    <div className="mb-6 max-w-sm">
      <label className="block text-xs font-medium tracking-wide text-white/60">
        Selected Brand
      </label>

      <div className="relative mt-2">
        <select
          className="
            w-full appearance-none
            rounded-xl border border-white/10
            bg-white/5 backdrop-blur-md
            px-4 py-2.5 pr-10
            text-sm text-white
            shadow-sm
            transition-colors
            focus:outline-none
            focus:border-[#7c4dff]/60
            focus:ring-2 focus:ring-[#7c4dff]/30
            hover:bg-white/10
          "
          value={selectedBrand?.id ?? ""}
          onChange={(e) => setSelectedBrandId(e.target.value)}
        >
          {brands.map((brand) => (
            <option
              key={brand.id}
              value={brand.id}
              className="bg-[#0f0f1a] text-white"
            >
              {brand.name}
            </option>
          ))}
        </select>

        {/* Chevron */}
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/50 text-sm">
          ▾
        </span>
      </div>
    </div>
  );
}
