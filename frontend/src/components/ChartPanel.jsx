export function ChartPanel({ title, action, children }) {
  return (
    <section className="panel rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-fleet-ink">{title}</h2>
        {action}
      </div>
      <div className="h-72">{children}</div>
    </section>
  );
}
