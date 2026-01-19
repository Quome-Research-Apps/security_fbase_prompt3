"use server";

import { surfaceCorrelations } from "@/ai/flows/surface-correlations-between-data";
import { HealthLog, EnvironmentalData } from "./types";

export async function getCorrelationAnalysis(
  healthLogs: HealthLog[],
  environmentalData: EnvironmentalData[]
) {
  try {
    const result = await surfaceCorrelations({
      loggedData: JSON.stringify(healthLogs),
      environmentalData: JSON.stringify(environmentalData),
    });
    return result.correlations;
  } catch (error) {
    console.error("Error in GenAI correlation analysis:", error);
    return "An error occurred while analyzing correlations. Please try again later.";
  }
}
