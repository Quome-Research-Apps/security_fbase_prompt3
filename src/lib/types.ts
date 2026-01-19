export type LogType = 'symptom' | 'medication' | 'lifestyle';

export interface BaseLog {
  id: string;
  timestamp: Date;
  type: LogType;
}

export interface SymptomLog extends BaseLog {
  type: 'symptom';
  name: string;
  severity: number; // e.g., 1-10
}

export interface MedicationLog extends BaseLog {
  type: 'medication';
  name: string;
  dosage: string; // e.g., "20mg"
}

export interface LifestyleLog extends BaseLog {
  type: 'lifestyle';
  activity: 'sleep' | 'diet' | 'exercise';
  details: string; // e.g., "8 hours", "low-fodmap", "30min cardio"
  quality?: number; // e.g., 1-10 for sleep
}

export type HealthLog = SymptomLog | MedicationLog | LifestyleLog;

export interface EnvironmentalData {
  timestamp: Date;
  temperature: number; // in Celsius
  humidity: number; // in %
  airQualityIndex: number; // AQI
  pollenCount: 'low' | 'moderate' | 'high' | 'very high';
}

export type CombinedDataPoint = {
  date: string;
  [key: string]: any;
};
