'use client'

import { useState } from 'react';
import { DataLogger } from '@/components/dashboard/data-logger';
import { CorrelationAnalyzer } from '@/components/dashboard/correlation-analyzer';
import { DashboardCharts } from '@/components/dashboard/charts';
import { mockHealthLogs, mockEnvironmentalData } from '@/lib/data';
import type { HealthLog, EnvironmentalData } from '@/lib/types';

export default function DashboardPage() {
  const [healthLogs, setHealthLogs] = useState<HealthLog[]>(mockHealthLogs);
  const [environmentalData] = useState<EnvironmentalData[]>(mockEnvironmentalData);

  const addHealthLog = (log: Omit<HealthLog, 'id' | 'timestamp'>) => {
    const newLog = {
      ...log,
      id: (healthLogs.length + 1).toString(),
      timestamp: new Date(),
    } as HealthLog;
    setHealthLogs(prevLogs => [...prevLogs, newLog].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's a snapshot of your health journey.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="space-y-8">
            <DataLogger addHealthLog={addHealthLog} />
            <CorrelationAnalyzer healthLogs={healthLogs} environmentalData={environmentalData} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <DashboardCharts healthLogs={healthLogs} environmentalData={environmentalData} />
        </div>
      </div>
    </div>
  );
}
