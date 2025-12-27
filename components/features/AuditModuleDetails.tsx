import { AuditModule } from "@/lib/types/audit";
import Badge from "@/components/ui/Badge";

type Props = {
  module: AuditModule;
};

export default function AuditModuleDetails({ module }: Props) {
  return (
    <div
      className="
        relative flex-1
        rounded-2xl border border-white/10
        bg-gradient-to-br from-white/[0.08] to-white/[0.02]
        backdrop-blur-xl
        p-6
        shadow-lg
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold tracking-wide text-white">
          {module.name}
        </h2>

        <div className="text-sm text-white/60">
          Score{" "}
          <span className="ml-1 font-semibold text-white">
            {module.score}/100
          </span>
        </div>
      </div>

      {/* Summary */}
      <p className="mt-4 text-sm leading-relaxed text-white/70">
        {module.summary}
      </p>

      {/* Issues */}
      <div className="mt-8">
        <h3 className="text-sm font-medium tracking-wide text-white/80">
          Issues
        </h3>

        {module.issues.length === 0 ? (
          <p className="mt-2 text-sm text-white/60">
            No major issues detected 🎉
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {module.issues.map((issue) => (
              <li
                key={issue.id}
                className="
                  rounded-xl border border-white/10
                  bg-white/5 backdrop-blur-md
                  p-4
                "
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-white">
                    {issue.title}
                  </p>

                  <Badge
                    label={issue.severity}
                    variant={issue.severity}
                  />
                </div>

                <p className="mt-2 text-sm text-white/60">
                  {issue.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Recommendations */}
      <div className="mt-8">
        <h3 className="text-sm font-medium tracking-wide text-white/80">
          Recommendations
        </h3>

        {module.recommendations.length === 0 ? (
          <p className="mt-2 text-sm text-white/60">
            No recommendations available.
          </p>
        ) : (
          <ul className="mt-3 list-disc pl-5 text-sm text-white/60 space-y-1">
            {module.recommendations.map((rec) => (
              <li key={rec.id}>{rec.text}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
