import brands from "@/mock-data/brands.json";
import { Brand } from "../types/brand";

export function getBrands(): Brand[] {
  return brands as Brand[];
}
