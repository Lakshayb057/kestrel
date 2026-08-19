export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export type StatusCode = 200 | 201 | 400 | 401 | 403 | 404 | 422 | 500 | 502 | 504;

export interface TimingBreakdown {
  dns: number;       // ms
  tcp: number;       // ms
  tls: number;       // ms
  ttfb: number;      // ms
  download: number;  // ms
  total: number;     // ms
}

export interface TraceRequest {
  id: string;
  timestamp: string;
  method: HttpMethod;
  endpoint: string;
  service: string;
  status: StatusCode;
  durationMs: number;
  payloadSizeKb: number;
  ip: string;
  headers: Record<string, string>;
  requestBody: Record<string, any>;
  responseBody: Record<string, any>;
  timing: TimingBreakdown;
  schemaValid: boolean;
  diff?: {
    field: string;
    expected: string;
    received: string;
    description: string;
  }[];
}
