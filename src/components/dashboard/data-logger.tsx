'use client'

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import type { HealthLog } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { HeartPulse, Pill, Dumbbell, PlusCircle } from 'lucide-react';

const symptomSchema = z.object({
  name: z.string().min(1, 'Symptom name is required.'),
  severity: z.number().min(1).max(10),
});

const medicationSchema = z.object({
  name: z.string().min(1, 'Medication name is required.'),
  dosage: z.string().min(1, 'Dosage is required.'),
});

const lifestyleSchema = z.object({
  activity: z.enum(['sleep', 'diet', 'exercise']),
  details: z.string().min(1, 'Details are required.'),
  quality: z.number().min(1).max(10).optional(),
});

type DataLoggerProps = {
  addHealthLog: (log: Omit<HealthLog, 'id' | 'timestamp'>) => void;
};

export function DataLogger({ addHealthLog }: DataLoggerProps) {
  const [logType, setLogType] = useState<'symptom' | 'medication' | 'lifestyle'>('symptom');
  const { toast } = useToast();

  const handleLog = (data: any) => {
    addHealthLog({ type: logType, ...data });
    toast({
        title: "Log Added",
        description: `Your ${logType} has been successfully recorded.`,
        variant: 'default'
    })
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <PlusCircle className="h-6 w-6" />
          Log New Entry
        </CardTitle>
        <CardDescription>What would you like to record today?</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex justify-around rounded-md bg-muted p-1">
          <Button variant={logType === 'symptom' ? 'default' : 'ghost'} onClick={() => setLogType('symptom')} className="flex-1" size="sm"><HeartPulse className="mr-2 h-4 w-4"/>Symptom</Button>
          <Button variant={logType === 'medication' ? 'default' : 'ghost'} onClick={() => setLogType('medication')} className="flex-1" size="sm"><Pill className="mr-2 h-4 w-4"/>Medication</Button>
          <Button variant={logType === 'lifestyle' ? 'default' : 'ghost'} onClick={() => setLogType('lifestyle')} className="flex-1" size="sm"><Dumbbell className="mr-2 h-4 w-4"/>Lifestyle</Button>
        </div>
        
        {logType === 'symptom' && <SymptomForm onLog={handleLog} />}
        {logType === 'medication' && <MedicationForm onLog={handleLog} />}
        {logType === 'lifestyle' && <LifestyleForm onLog={handleLog} />}
      </CardContent>
    </Card>
  );
}

function SymptomForm({ onLog }: { onLog: (data: z.infer<typeof symptomSchema>) => void }) {
  const form = useForm<z.infer<typeof symptomSchema>>({
    resolver: zodResolver(symptomSchema),
    defaultValues: { name: '', severity: 5 },
  });

  const onSubmit = (values: z.infer<typeof symptomSchema>) => {
    onLog(values);
    form.reset();
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField name="name" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Symptom</FormLabel>
            <FormControl><Input placeholder="e.g., Headache, Fatigue" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField name="severity" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Severity: {field.value}</FormLabel>
            <FormControl><Slider min={1} max={10} step={1} value={[field.value]} onValueChange={(v) => field.onChange(v[0])} /></FormControl>
          </FormItem>
        )} />
        <Button type="submit" className="w-full">Log Symptom</Button>
      </form>
    </Form>
  );
}

function MedicationForm({ onLog }: { onLog: (data: z.infer<typeof medicationSchema>) => void }) {
  const form = useForm<z.infer<typeof medicationSchema>>({
    resolver: zodResolver(medicationSchema),
    defaultValues: { name: '', dosage: '' },
  });

   const onSubmit = (values: z.infer<typeof medicationSchema>) => {
    onLog(values);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField name="name" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Medication</FormLabel>
            <FormControl><Input placeholder="e.g., Ibuprofen" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField name="dosage" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Dosage</FormLabel>
            <FormControl><Input placeholder="e.g., 200mg" {...field} /></FormControl>
             <FormMessage />
          </FormItem>
        )} />
        <Button type="submit" className="w-full">Log Medication</Button>
      </form>
    </Form>
  );
}

function LifestyleForm({ onLog }: { onLog: (data: z.infer<typeof lifestyleSchema>) => void }) {
  const form = useForm<z.infer<typeof lifestyleSchema>>({
    resolver: zodResolver(lifestyleSchema),
    defaultValues: { activity: 'sleep', details: '', quality: 5 },
  });

  const onSubmit = (values: z.infer<typeof lifestyleSchema>) => {
    onLog(values);
    form.reset();
  };

  const activity = form.watch('activity');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField name="activity" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Activity</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl><SelectTrigger><SelectValue placeholder="Select an activity" /></SelectTrigger></FormControl>
              <SelectContent>
                <SelectItem value="sleep">Sleep</SelectItem>
                <SelectItem value="diet">Diet</SelectItem>
                <SelectItem value="exercise">Exercise</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField name="details" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Details</FormLabel>
            <FormControl><Textarea placeholder={activity === 'sleep' ? 'e.g., 8 hours' : activity === 'diet' ? 'e.g., Low-FODMAP meal' : 'e.g., 30-minute walk'} {...field} /></FormControl>
             <FormMessage />
          </FormItem>
        )} />
        {activity === 'sleep' && (
          <FormField name="quality" control={form.control} render={({ field }) => (
            <FormItem>
              <FormLabel>Sleep Quality: {field.value}</FormLabel>
              <FormControl><Slider min={1} max={10} step={1} value={[field.value || 5]} onValueChange={(v) => field.onChange(v[0])} /></FormControl>
            </FormItem>
          )} />
        )}
        <Button type="submit" className="w-full">Log Lifestyle</Button>
      </form>
    </Form>
  );
}
