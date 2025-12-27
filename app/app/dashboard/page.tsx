import { getDashboardSnapshot } from "@/lib/data/dashboard";
import DashboardContent from "@/components/features/DashboardContent";

export default function DashboardPage() {
  const snapshot = getDashboardSnapshot();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-wide text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-white/60">
          High-level summary derived from Kasparro’s AI audit modules.
        </p>
      </div>

      {/* Dashboard Content */}
      <DashboardContent snapshot={snapshot} />
    </div>
  );
}
