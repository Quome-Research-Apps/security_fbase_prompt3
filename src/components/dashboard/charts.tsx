'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, ComposedChart } from 'recharts';
import type { HealthLog, EnvironmentalData, CombinedDataPoint, SymptomLog, LifestyleLog } from '@/lib/types';
import { format } from 'date-fns';

type DashboardChartsProps = {
  healthLogs: HealthLog[];
  environmentalData: EnvironmentalData[];
};

const chartConfigSymptom: ChartConfig = {
  Headache: { label: 'Headache', color: 'hsl(var(--chart-1))' },
  Fatigue: { label: 'Fatigue', color: 'hsl(var(--chart-2))' },
};

const chartConfigComparison: ChartConfig = {
  severity: { label: 'Symptom Severity', color: 'hsl(var(--chart-1))' },
  quality: { label: 'Sleep Quality', color: 'hsl(var(--chart-2))' },
  temperature: { label: 'Temperature (°C)', color: 'hsl(var(--chart-2))' },
};

export function DashboardCharts({ healthLogs, environmentalData }: DashboardChartsProps) {
  const combinedData = useMemo(() => {
    const dataMap = new Map<string, CombinedDataPoint>();

    const allLogs = [...healthLogs, ...environmentalData];

    allLogs.forEach(log => {
      const date = format(log.timestamp, 'MMM dd');
      if (!dataMap.has(date)) {
        dataMap.set(date, { date });
      }
      const entry = dataMap.get(date)!;

      if ('name' in log && (log.type === 'symptom')) {
        entry[log.name] = log.severity;
      }
      if ('activity' in log && log.activity === 'sleep' && log.quality) {
        entry['sleepQuality'] = log.quality;
      }
      if ('temperature' in log) {
        entry['temperature'] = parseFloat(log.temperature.toFixed(1));
      }
    });

    return Array.from(dataMap.values()).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [healthLogs, environmentalData]);
  
  const symptomComparisonData = useMemo(() => {
     const headacheLogs = healthLogs.filter(log => log.type === 'symptom' && log.name === 'Headache') as SymptomLog[];
     const sleepLogs = healthLogs.filter(log => log.type === 'lifestyle' && log.activity === 'sleep') as LifestyleLog[];
     
     const dataMap = new Map<string, { date: string; severity?: number; quality?: number}>();

     headacheLogs.forEach(log => {
         const date = format(log.timestamp, 'MMM dd');
         if (!dataMap.has(date)) dataMap.set(date, { date });
         dataMap.get(date)!.severity = log.severity;
     });

     sleepLogs.forEach(log => {
         const date = format(log.timestamp, 'MMM dd');
         if (!dataMap.has(date)) dataMap.set(date, { date });
         if (log.quality) dataMap.get(date)!.quality = log.quality;
     });
     
     return Array.from(dataMap.values()).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  }, [healthLogs]);


  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle className="font-headline">Health Visualizations</CardTitle>
        <CardDescription>Track your logs and environmental factors over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="symptoms">
          <TabsList>
            <TabsTrigger value="symptoms">Symptom Trends</TabsTrigger>
            <TabsTrigger value="comparison">Symptom vs. Sleep</TabsTrigger>
            <TabsTrigger value="environment">Symptom vs. Environment</TabsTrigger>
          </TabsList>
          <TabsContent value="symptoms">
            <ChartContainer config={chartConfigSymptom} className="h-[250px] w-full">
              <LineChart data={combinedData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis domain={[0, 10]}/>
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line dataKey="Headache" type="monotone" stroke="var(--color-Headache)" strokeWidth={2} dot={false} />
                <Line dataKey="Fatigue" type="monotone" stroke="var(--color-Fatigue)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="comparison">
             <ChartContainer config={chartConfigComparison} className="h-[250px] w-full">
                <ComposedChart data={symptomComparisonData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-1))" domain={[0,10]}/>
                    <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" domain={[0,10]}/>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="severity" yAxisId="left" fill="var(--color-severity)" radius={4} />
                    <Line dataKey="quality" yAxisId="right" type="monotone" stroke="var(--color-quality)" strokeWidth={2} dot={true} />
                </ComposedChart>
             </ChartContainer>
          </TabsContent>
           <TabsContent value="environment">
             <ChartContainer config={chartConfigComparison} className="h-[250px] w-full">
                <ComposedChart data={combinedData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-1))" domain={[0,10]} name="Severity" />
                    <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" name="Temperature" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="Headache" name="Headache Severity" yAxisId="left" fill="var(--color-severity)" radius={4} />
                    <Line dataKey="temperature" name="Temperature" yAxisId="right" type="monotone" stroke="var(--color-temperature)" strokeWidth={2} dot={false} />
                </ComposedChart>
             </ChartContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
