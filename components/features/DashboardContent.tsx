"use client";

import ScoreCard from "@/components/ui/ScoreCard";
import BrandSelector from "@/components/features/BrandSelector";
import { useBrand } from "@/lib/context/BrandContext";
import { DashboardSnapshot } from "@/lib/types/dashboard";

type DashboardContentProps = {
  snapshot: DashboardSnapshot;
};

export default function DashboardContent({
  snapshot,
}: DashboardContentProps) {
  const { selectedBrand } = useBrand();

  return (
    <div className="space-y-6">
      {/* Brand Context */}
      <div>
        <p className="text-xs font-medium tracking-wide text-white/50">
          Active Brand
        </p>
        <p className="text-sm font-semibold text-white">
          {selectedBrand?.name}
        </p>
      </div>

      {/* Brand Selector */}
      <BrandSelector />

      {/* Score Grid */}
      <div
        className="
          mt-6 grid grid-cols-1 gap-4
          sm:grid-cols-2 lg:grid-cols-4
        "
      >
        <ScoreCard
          label="AI Visibility Score"
          value={snapshot.aiVisibilityScore}
        />

        <ScoreCard
          label="EEAT Score"
          value={snapshot.trustScore}
        />

        <ScoreCard
          label="Non-Branded Keyword Coverage"
          value={`${snapshot.nonBrandedCoverage}%`}
        />

        <ScoreCard
          label="Last Audit"
          value={snapshot.lastAuditAt.split("T")[0]}
        />
      </div>
    </div>
  );
}
