'use client';

import { ChartContainer } from "@/components/ui/chart";
import { TrendingUp } from 'lucide-react';
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";

export function WealthScore() {
  const score = 43;
  const chartData = [{ name: "score", value: score, fill: "url(#score-gradient)" }];

  return (
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative h-48 w-48 shrink-0">
          <ChartContainer
            config={{}}
            className="absolute -top-4 -left-4 h-full w-full"
          >
            <svg>
                <defs>
                    <linearGradient id="score-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--gradient-end))" />
                        <stop offset="100%" stopColor="hsl(var(--gradient-start))" />
                    </linearGradient>
                </defs>
            </svg>
            <RadialBarChart
              data={chartData}
              startAngle={210}
              endAngle={-30}
              innerRadius="80%"
              outerRadius="100%"
              barSize={16}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar
                dataKey="value"
                background={{ fill: "hsl(var(--muted))" }}
                cornerRadius={8}
                data={chartData}
              />
            </RadialBarChart>
          </ChartContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-foreground">{score}</span>
            <span className="text-sm text-muted-foreground">out of 100</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-center sm:text-left">
            <h2 className="text-xl font-semibold text-foreground">Your Wealth Score is {score}</h2>
            <p className="text-muted-foreground">You need <span className="font-bold text-foreground">+27 points</span> to reach a good score.</p>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-green-600 font-semibold">
                <TrendingUp className="h-4 w-4" />
                <span>Better than 46% of peers</span>
            </div>
        </div>
      </div>
  );
}
