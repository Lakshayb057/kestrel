export type DashboardTab = 'traces' | 'tunnels' | 'schemas' | 'alerts' | 'keys' | 'settings';

export interface TunnelEndpoint {
  id: string;
  name: string;
  subdomain: string;
  publicUrl: string;
  targetPort: number;
  status: 'online' | 'idle' | 'offline';
  requestsCount: number;
  avgLatencyMs: number;
  createdAt: string;
  protocol: 'HTTP' | 'HTTPS' | 'TCP' | 'WS';
}

export interface SchemaDefinition {
  id: string;
  name: string;
  routePattern: string;
  description: string;
  schemaJson: string;
  version: string;
  strictMode: boolean;
  lastUpdated: string;
  mismatchesCount: number;
}

export interface AnomalyAlert {
  id: string;
  name: string;
  metric: 'latency' | 'status_5xx' | 'schema_mismatch' | 'packet_loss';
  threshold: string;
  status: 'active' | 'triggered' | 'muted';
  lastTriggered?: string;
  triggerCount: number;
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  keyMasked: string;
  rawKey?: string;
  createdAt: string;
  lastUsed: string;
  permissions: 'read-only' | 'read-write' | 'admin';
}
