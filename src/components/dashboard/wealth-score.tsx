'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartContainer } from "@/components/ui/chart";
import { RadialBar, RadialBarChart } from "recharts";

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
};

export function WealthScore() {
  const [date, setDate] = useState('');
  const score = 62;
  const chartData = [{ name: "score", value: score, fill: "var(--color-score)" }];

  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your WealthUp Score</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <div className="relative h-40 w-40">
          <ChartContainer
            config={chartConfig}
            className="absolute -top-6 -left-2 h-full w-full"
          >
            <RadialBarChart
              data={chartData}
              innerRadius="80%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              barSize={16}
            >
              <RadialBar 
                dataKey="value" 
                background={{ fill: "hsl(var(--muted))" }} 
                cornerRadius={8} 
              />
            </RadialBarChart>
          </ChartContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-primary">{score}</span>
            <span className="text-sm text-muted-foreground">out of 100</span>
          </div>
        </div>
        <div className="text-center">
          <p className="font-semibold text-card-foreground">You are in top 28% of your peers</p>
          <p className="text-sm text-muted-foreground">
            {date ? `Last updated: ${date}` : <>&nbsp;</>}
          </p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="outline">Details</Button>
      </CardFooter>
    </Card>
  );
}
