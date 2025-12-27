"use client";

import { useState } from "react";
import { AuditModule } from "@/lib/types/audit";
import AuditModuleList from "./AuditModuleList";
import AuditModuleDetails from "./AuditModuleDetails";

type AuditContentProps = {
  modules: AuditModule[];
};

export default function AuditContent({ modules }: AuditContentProps) {
  const [selectedModuleId, setSelectedModuleId] = useState(modules[0]?.id);

  const selectedModule =
    modules.find((m) => m.id === selectedModuleId) ?? modules[0];

  return (
    <div
      className="
        relative
        flex flex-col gap-6 lg:flex-row
        rounded-2xl border border-white/10
        bg-gradient-to-br from-white/[0.08] to-white/[0.02]
        backdrop-blur-xl
        p-4 lg:p-6
        shadow-lg
        overflow-hidden
      "
    >
      {/* subtle inner glow */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0
          rounded-2xl
          bg-gradient-to-br from-[#7c4dff]/10 via-transparent to-transparent
          opacity-40
        "
      />

      {/* Content layer (keeps glow behind) */}
      <div className="relative flex flex-col gap-6 lg:flex-row w-full">
        <AuditModuleList
          modules={modules}
          selectedModuleId={selectedModuleId}
          onSelect={setSelectedModuleId}
        />

        <AuditModuleDetails module={selectedModule} />
      </div>
    </div>
  );
}
