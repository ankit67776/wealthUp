'use client';
import { Separator } from '../ui/separator';

const metrics = [
  { name: 'Net worth', value: 80, color: 'bg-chart-1' },
  { name: 'Cash flow', value: 60, color: 'bg-chart-2' },
  { name: 'Investments', value: 90, color: 'bg-chart-3' },
  { name: 'Debt', value: 40, color: 'bg-chart-4' },
  { name: 'Insurance', value: 75, color: 'bg-chart-5' },
  { name: 'Savings', value: 85, color: 'bg-chart-6' },
];

function MultiColorProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="w-full bg-muted rounded-full h-1.5">
      <div className={`${color} h-1.5 rounded-full`} style={{ width: `${value}%` }}></div>
    </div>
  );
}

export function ScoreBreakdown() {
  return (
    <div className='flex flex-col gap-4'>
      <div>
        <h3 className="font-semibold text-card-foreground">Score Breakdown</h3>
        <p className="text-sm text-muted-foreground mt-1">This is how your wealth score is calculated.</p>
      </div>
      <Separator/>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {metrics.map((metric) => (
          <div key={metric.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium">{metric.name}</span>
              <span className="text-sm font-bold text-primary">{metric.value}/100</span>
            </div>
            <MultiColorProgressBar value={metric.value} color={metric.color} />
          </div>
        ))}
      </div>
    </div>
  );
}
