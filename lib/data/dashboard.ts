import snapshot from "@/mock-data/dashboard.json";
import { DashboardSnapshot } from "../types/dashboard";

export function getDashboardSnapshot(): DashboardSnapshot {
  return snapshot as DashboardSnapshot;
}
