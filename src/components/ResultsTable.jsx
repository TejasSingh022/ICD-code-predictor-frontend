function ProbabilityBar({ probability }) {
  const pct = (probability * 100).toFixed(1);
  const width = `${Math.max(probability * 100, 2)}%`;

  let barColor = 'bg-success';
  if (probability < 0.5) barColor = 'bg-error';
  else if (probability < 0.75) barColor = 'bg-warning';

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 rounded-full bg-surface-lighter overflow-hidden">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-700 ease-out`}
          style={{ width }}
        />
      </div>
      <span className="text-xs font-mono font-medium w-14 text-right text-text-muted">{pct}%</span>
    </div>
  );
}

export default function ResultsTable({ codes }) {
  const sorted = [...codes].sort((a, b) => b.probability - a.probability);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-semibold text-text">Predicted ICD Codes</h2>
        <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary">
          {sorted.length} {sorted.length === 1 ? 'code' : 'codes'}
        </span>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block overflow-hidden rounded-xl border border-border">
        <table id="results-table" className="w-full text-sm">
          <thead>
            <tr className="bg-surface-lighter/50">
              <th className="px-5 py-3 text-left font-medium text-text-muted">#</th>
              <th className="px-5 py-3 text-left font-medium text-text-muted">ICD Code</th>
              <th className="px-5 py-3 text-left font-medium text-text-muted w-1/2">Probability</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {sorted.map((item, index) => (
              <tr
                key={item.code}
                className="bg-surface hover:bg-surface-light transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-5 py-3.5 text-text-muted text-xs">{index + 1}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-mono font-semibold text-primary">
                    {item.code}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <ProbabilityBar probability={item.probability} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="sm:hidden space-y-3">
        {sorted.map((item, index) => (
          <div
            key={item.code}
            className="rounded-xl border border-border bg-surface p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-mono font-semibold text-primary">
                {item.code}
              </span>
              <span className="text-xs text-text-muted">#{index + 1}</span>
            </div>
            <ProbabilityBar probability={item.probability} />
          </div>
        ))}
      </div>
    </div>
  );
}
