import AppLayout from "@/components/layout/AppLayout";
import { BrandProvider } from "@/lib/context/BrandContext";
import { getBrands } from "@/lib/data/brands";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const brands = getBrands();

  return (
    <BrandProvider brands={brands}>
      <AppLayout>{children}</AppLayout>
    </BrandProvider>
  );
}
