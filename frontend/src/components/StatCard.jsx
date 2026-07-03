import clsx from "clsx";

export function StatCard({ icon: Icon, label, value, tone = "orange", detail }) {
  const tones = {
    orange: "bg-orange-50 text-fleet-saffron",
    green: "bg-emerald-50 text-fleet-green",
    ink: "bg-stone-100 text-fleet-ink"
  };

  return (
    <div className="panel rounded-lg p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-fleet-muted">{label}</p>
          <p className="mt-1 text-2xl font-black text-fleet-ink">{value}</p>
          {detail ? <p className="mt-1 text-xs font-semibold text-fleet-green">{detail}</p> : null}
        </div>
        {Icon ? (
          <span className={clsx("grid h-11 w-11 place-items-center rounded-lg", tones[tone])}>
            <Icon size={21} />
          </span>
        ) : null}
      </div>
    </div>
  );
}
