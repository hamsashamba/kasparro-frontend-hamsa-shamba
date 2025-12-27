import { getAuditModules } from "@/lib/data/audit";
import AuditContent from "@/components/features/AuditContent";

export default function AuditPage() {
  const modules = getAuditModules();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-wide text-white">
          Audit
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Review AI visibility, trust, coverage, and risks across modules
        </p>
      </div>

      {/* Audit Workspace */}
      <AuditContent modules={modules} />
    </div>
  );
}
