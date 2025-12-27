type ScoreCardProps = {
  label: string;
  value: string | number;
};

export default function ScoreCard({ label, value }: ScoreCardProps) {
  return (
    <div
      className="
        rounded-2xl border border-white/10
        bg-white/5 backdrop-blur-xl
        p-5 shadow-lg
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl
      "
    >
      <p className="text-sm font-medium text-white/60">
        {label}
      </p>

      <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
        {value}
      </p>
    </div>
  );
}
