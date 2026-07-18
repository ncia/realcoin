"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PortfolioChartProps {
  longRatio: number;
  shortRatio: number;
}

export function PortfolioChart({ longRatio, shortRatio }: PortfolioChartProps) {
  const data = [
    { name: "Long (매수)", value: longRatio, color: "var(--chart-1)" },
    { name: "Short (공매도/인버스)", value: shortRatio, color: "var(--chart-2)" },
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Global Long/Short 포지션</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
