import { AuditModule } from "@/lib/types/audit";

type Props = {
  modules: AuditModule[];
  selectedModuleId?: string;
  onSelect: (id: string) => void;
};

export default function AuditModuleList({
  modules,
  selectedModuleId,
  onSelect,
}: Props) {
  return (
    <aside
      className="
        w-full lg:w-64
        rounded-2xl border border-white/10
        bg-white/5 backdrop-blur-xl
        p-2
        space-y-1
      "
    >
      {modules.map((module) => {
        const isActive = module.id === selectedModuleId;

        return (
          <button
            key={module.id}
            onClick={() => onSelect(module.id)}
            className={`
              group w-full rounded-xl px-4 py-3 text-left text-sm
              transition-all duration-200
              ${
                isActive
                  ? "bg-[#7c4dff]/20 text-white shadow-inner"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }
            `}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium truncate">
                {module.name}
              </span>

              <span
                className={`
                  text-xs font-semibold
                  ${
                    isActive
                      ? "text-[#cbb7ff]"
                      : "text-white/50 group-hover:text-white/70"
                  }
                `}
              >
                {module.score}
              </span>
            </div>
          </button>
        );
      })}
    </aside>
  );
}
