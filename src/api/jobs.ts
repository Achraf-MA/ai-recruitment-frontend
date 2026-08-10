import { apiRequest } from "./client";
import type { Job } from "../types/job";

export function fetchAllJobs(): Promise<Job[]> {
  return apiRequest<Job[]>("/jobs");
}

export function fetchJob(jobId: string): Promise<Job> {
  return apiRequest<Job>(`/jobs/${jobId}`);
}
