export interface SystemNodeState {
  id: string;
  type: 'quantum' | 'classical' | 'hybrid';
  status: 'active' | 'idle' | 'error';
  load: number;
}
