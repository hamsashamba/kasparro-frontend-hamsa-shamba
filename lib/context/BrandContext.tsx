"use client";

import { createContext, useContext, useState } from "react";
import { Brand } from "@/lib/types/brand";

type BrandContextType = {
  brands: Brand[];
  selectedBrand: Brand | null;
  setSelectedBrandId: (id: string) => void;
};

const BrandContext = createContext<BrandContextType | undefined>(undefined);

type BrandProviderProps = {
  brands: Brand[];
  children: React.ReactNode;
};

export function BrandProvider({ brands, children }: BrandProviderProps) {
  const [selectedBrandId, setSelectedBrandId] = useState<string>(
    brands[0]?.id
  );

  const selectedBrand =
    brands.find((b) => b.id === selectedBrandId) ?? null;

  return (
    <BrandContext.Provider
      value={{
        brands,
        selectedBrand,
        setSelectedBrandId,
      }}
    >
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error("useBrand must be used within BrandProvider");
  }
  return context;
}
