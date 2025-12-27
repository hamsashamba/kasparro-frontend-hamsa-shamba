import modules from "@/mock-data/audit-modules.json";
import { AuditModule } from "@/lib/types/audit";

export function getAuditModules(): AuditModule[] {
  return modules as AuditModule[];
}
