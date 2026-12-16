export interface DevelopmentState {
  code: string;
  language: string;
  timestamp?: number;
}

export interface CodeSnapshot {
  code: string;
  language: string;
  timestamp?: number;
}

export interface SystemBackup {
  id: string;
  timestamp: number;
  state: DevelopmentState | null;
  snapshots: CodeSnapshot[];
}
