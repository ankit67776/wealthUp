'use client';

const metrics = [
  { name: 'Savings', value: 15, max: 20, gradient: 'bg-gradient-to-r from-cyan-500 to-blue-500' },
  { name: 'Investments', value: 5, max: 20, gradient: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  { name: 'Net worth', value: 10, max: 20, gradient: 'bg-gradient-to-r from-yellow-500 to-orange-500' },
  { name: 'Insurance', value: 3, max: 20, gradient: 'bg-gradient-to-r from-emerald-500 to-teal-500' },
  { name: 'Debt', value: 5, max: 20, gradient: 'bg-gradient-to-r from-red-500 to-rose-500' },
  { name: 'Cash flow', value: 5, max: 20, gradient: 'bg-gradient-to-r from-indigo-500 to-violet-500' },
];

export function ScoreBreakdown() {
  return (
    <div className='flex flex-col gap-4'>
      <div>
        <h3 className="font-semibold text-card-foreground">Where you stand</h3>
        <p className="text-sm text-muted-foreground mt-1">Your score is based on 6 key pillars.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {metrics.map((metric) => (
          <div key={metric.name}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-medium">{metric.name}</span>
              <span className="text-sm font-semibold text-foreground">{metric.value}<span className="text-muted-foreground">/{metric.max}</span></span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
                <div className={`${metric.gradient} h-2 rounded-full`} style={{ width: `${(metric.value / metric.max) * 100}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
