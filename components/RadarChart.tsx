'use client';

import { CategoryResult } from '@/types';
import { CATEGORIES } from '@/data/questions';
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

interface RadarChartProps {
  categoryResults: CategoryResult[];
}

export function RadarChart({ categoryResults }: RadarChartProps) {
  // Recharts用のデータ形式に変換
  const data = categoryResults.map(cr => ({
    category: CATEGORIES[cr.category].name,
    score: cr.score,
    fullMark: 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RechartsRadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="category" />
        <PolarRadiusAxis angle={90} domain={[0, 100]} />
        <Radar
          name="スコア"
          dataKey="score"
          stroke="#3b82f6"
          fill="#3b82f6"
          fillOpacity={0.6}
        />
      </RechartsRadarChart>
    </ResponsiveContainer>
  );
}
