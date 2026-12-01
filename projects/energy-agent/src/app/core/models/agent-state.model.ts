export interface TelemetryCard {
  title: string;
  value: string;
  delta: string;
  status: 'good' | 'warning' | 'critical';
}

export interface AgentDecision {
  id: string;
  step: string;
  status: 'completed' | 'in-progress' | 'pending';
  detail: string;
  confidence: number;
  timestamp: string;
}

export interface EnergyAgentResponse {
  systemStatus: string;
  confidence: number;
  activeSafeguards: number;
  demandMw: number;
  solarSharePercent: number;
  batteryReservePercent: number;
  gridImportMw: number;
  telemetry: TelemetryCard[];
  decisions: AgentDecision[];
  workflow: {
    title: string;
    description: string;
    steps: Array<{ title: string; detail: string }>;
  };
}
