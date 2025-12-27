type BadgeProps = {
  label: string;
  variant?: "low" | "medium" | "high";
};

const variantStyles = {
  low: "bg-green-500/15 text-green-300 border-green-400/30",
  medium: "bg-yellow-500/15 text-yellow-300 border-yellow-400/30",
  high: "bg-red-500/15 text-red-300 border-red-400/30",
};

export default function Badge({ label, variant = "low" }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full
        px-2.5 py-0.5 text-xs font-medium
        border backdrop-blur-md
        transition-colors
        ${variantStyles[variant]}
      `}
    >
      {label}
    </span>
  );
}
