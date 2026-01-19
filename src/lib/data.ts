import { HealthLog, EnvironmentalData } from './types';

const today = new Date();
const generatePastDate = (daysAgo: number): Date => {
  const date = new Date(today);
  date.setDate(today.getDate() - daysAgo);
  return date;
};

export const mockHealthLogs: HealthLog[] = [
  // Day 1
  { id: '1', timestamp: generatePastDate(14), type: 'symptom', name: 'Headache', severity: 6 },
  { id: '2', timestamp: generatePastDate(14), type: 'lifestyle', activity: 'sleep', details: '6 hours', quality: 5 },
  { id: '3', timestamp: generatePastDate(14), type: 'medication', name: 'Ibuprofen', dosage: '400mg' },
  // Day 2
  { id: '4', timestamp: generatePastDate(13), type: 'symptom', name: 'Headache', severity: 4 },
  { id: '5', timestamp: generatePastDate(13), type: 'symptom', name: 'Fatigue', severity: 7 },
  { id: '6', timestamp: generatePastDate(13), type: 'lifestyle', activity: 'sleep', details: '8 hours', quality: 8 },
  // Day 3
  { id: '7', timestamp: generatePastDate(12), type: 'symptom', name: 'Headache', severity: 2 },
  { id: '8', timestamp: generatePastDate(12), type: 'lifestyle', activity: 'exercise', details: '30min walk' },
  // Day 4
  { id: '9', timestamp: generatePastDate(11), type: 'symptom', name: 'Fatigue', severity: 5 },
  { id: '10', timestamp: generatePastDate(11), type: 'lifestyle', activity: 'sleep', details: '7 hours', quality: 7 },
  // Day 5
  { id: '11', timestamp: generatePastDate(10), type: 'symptom', name: 'Headache', severity: 7 },
  { id: '12', timestamp: generatePastDate(10), type: 'symptom', name: 'Fatigue', severity: 8 },
  { id: '13', timestamp: generatePastDate(10), type: 'lifestyle', activity: 'sleep', details: '5 hours', quality: 4 },
  { id: '14', timestamp: generatePastDate(10), type: 'medication', name: 'Sumatriptan', dosage: '50mg' },
  // Day 6
  { id: '15', timestamp: generatePastDate(9), type: 'symptom', name: 'Headache', severity: 3 },
  // Day 7
  { id: '16', timestamp: generatePastDate(8), type: 'lifestyle', activity: 'sleep', details: '9 hours', quality: 9 },
  // Day 8
  { id: '17', timestamp: generatePastDate(7), type: 'symptom', name: 'Headache', severity: 5 },
  { id: '18', timestamp: generatePastDate(7), type: 'lifestyle', activity: 'diet', details: 'Spicy food' },
  // Day 9
  { id: '19', timestamp: generatePastDate(6), type: 'symptom', name: 'Headache', severity: 6 },
  { id: '20', timestamp: generatePastDate(6), type: 'symptom', name: 'Fatigue', severity: 6 },
  { id: '21', timestamp: generatePastDate(6), type: 'medication', name: 'Ibuprofen', dosage: '400mg' },
  // Day 10
  { id: '22', timestamp: generatePastDate(5), type: 'symptom', name: 'Headache', severity: 4 },
  // Day 11
  { id: '23', timestamp: generatePastDate(4), type: 'symptom', name: 'Fatigue', severity: 4 },
  { id: '24', timestamp: generatePastDate(4), type: 'lifestyle', activity: 'exercise', details: '1-hour yoga' },
  // Day 12
  { id: '25', timestamp: generatePastDate(3), type: 'lifestyle', activity: 'sleep', details: '7 hours', quality: 6 },
  // Day 13
  { id: '26', timestamp: generatePastDate(2), type: 'symptom', name: 'Headache', severity: 8 },
  { id: '27', timestamp: generatePastDate(2), type: 'medication', name: 'Sumatriptan', dosage: '100mg' },
  // Day 14
  { id: '28', timestamp: generatePastDate(1), type: 'symptom', name: 'Headache', severity: 3 },
  { id: '29', timestamp: generatePastDate(1), type: 'symptom', name: 'Fatigue', severity: 5 },
];

export const mockEnvironmentalData: EnvironmentalData[] = Array.from({ length: 15 }, (_, i) => ({
  timestamp: generatePastDate(14 - i),
  temperature: 10 + Math.random() * 15,
  humidity: 40 + Math.random() * 40,
  airQualityIndex: 20 + Math.random() * 80,
  pollenCount: ['low', 'moderate', 'high', 'very high'][Math.floor(Math.random() * 4)] as 'low' | 'moderate' | 'high' | 'very high',
}));
