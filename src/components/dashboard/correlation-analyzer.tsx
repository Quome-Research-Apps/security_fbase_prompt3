'use client'

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getCorrelationAnalysis } from '@/lib/actions';
import { BrainCircuit, Sparkles } from 'lucide-react';
import type { HealthLog, EnvironmentalData } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type CorrelationAnalyzerProps = {
  healthLogs: HealthLog[];
  environmentalData: EnvironmentalData[];
};

export function CorrelationAnalyzer({ healthLogs, environmentalData }: CorrelationAnalyzerProps) {
  const [isPending, startTransition] = useTransition();
  const [analysis, setAnalysis] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAnalysis = () => {
    startTransition(async () => {
      const result = await getCorrelationAnalysis(healthLogs, environmentalData);
      if(result.includes('error')) {
        toast({
            title: "Analysis Failed",
            description: result,
            variant: 'destructive'
        })
      } else {
        setAnalysis(result);
      }
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <BrainCircuit className="h-6 w-6" />
          AI Correlation Analysis
        </CardTitle>
        <CardDescription>
          Discover potential connections between your logs and environmental factors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {analysis ? (
          <div className="space-y-4">
            <div className="prose prose-sm max-w-none rounded-md border border-accent/50 bg-accent/10 p-4 text-accent-foreground">
              <p>{analysis}</p>
            </div>
            <Button variant="outline" className="w-full" onClick={() => setAnalysis(null)}>
              Run Analysis Again
            </Button>
          </div>
        ) : isPending ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-10 w-full mt-4" />
          </div>
        ) : (
          <div className="text-center space-y-4 p-4 border-dashed border-2 rounded-lg">
             <div className="flex justify-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-primary"/>
                </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Click the button to let our AI analyze your data for hidden patterns.
            </p>
            <Button onClick={handleAnalysis} disabled={isPending} className="w-full">
              Analyze Correlations
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
