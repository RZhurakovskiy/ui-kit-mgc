export type DowntimeType = 'planned' | 'unplanned' | 'emergency';
export interface Layout { id: number; title: string; description: string }
export interface Workstation { id: number; layoutId: number; title: string; x: number; y: number }
export interface Shift {
  id: number; layoutId: number; workstationId: number; date: string; number: number;
  start: string; end: string; status: 'open' | 'closed'; masterId: number; operatorId: number;
}
export interface ModelRun {
  id: number; shiftId: number; modelId: number; planned: number; input: number; good: number; start: string; end: string | null;
}
export interface QualityEvent { id: number; runId: number; kind: 'scrap' | 'nrft'; quantity: number; title: string; at: string }
export interface DowntimeEvent { id: number; runId: number; type: DowntimeType; title: string; start: string; end: string | null }
export interface DemoData {
  version: string; date: string; now: string;
  layouts: Layout[];
  workstations: Workstation[];
  shifts: Shift[];
  modelRuns: ModelRun[];
  qualityEvents: QualityEvent[];
  downtimeEvents: DowntimeEvent[];
  downtimeTypes: Array<{ id: DowntimeType; title: string; storedType: string; mgcType: string }>;
  vehicleModels: Array<{ id: number; title: string; article: string; body: string; color: string }>;
  people: Array<{ id: number; fullname: string; role: string }>;
}
export interface Totals { planned: number; input: number; good: number; scrap: number; rework: number; stops: number; stopMinutes: number }

export const DEMO_DEFAULT_DATE: string;
export const DEMO_TIME_ZONE: string;
export function getDemoDate(now?: Date): string;
export function createAndonDemoData(date?: string): DemoData;
export function getDowntimeMinutes(event: DowntimeEvent, now: string): number;
export function summarizeRuns(data: DemoData, runs: ModelRun[]): Totals;
