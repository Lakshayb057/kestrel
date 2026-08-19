import React, { createContext, useContext, useState } from 'react';
import { TraceRequest } from '../types/telemetry';
import { TunnelEndpoint, SchemaDefinition, AnomalyAlert, ApiKey, DashboardTab } from '../types/dashboard';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface TelemetryContextType {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  traces: TraceRequest[];
  selectedTraceId: string;
  setSelectedTraceId: (id: string) => void;
  selectedTrace: TraceRequest;
  replayTrace: (id: string) => void;
  clearTraces: () => void;
  tunnels: TunnelEndpoint[];
  createTunnel: (name: string, port: number) => void;
  toggleTunnelStatus: (id: string) => void;
  deleteTunnel: (id: string) => void;
  schemas: SchemaDefinition[];
  addSchema: (name: string, route: string, schemaJson: string) => void;
  deleteSchema: (id: string) => void;
  alerts: AnomalyAlert[];
  toggleAlert: (id: string) => void;
  apiKeys: ApiKey[];
  createApiKey: (name: string, permissions: 'read-only' | 'read-write' | 'admin') => string;
  revokeApiKey: (id: string) => void;
  dispatchSimulatedWebhook: (serviceType?: string) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const INITIAL_TRACES: TraceRequest[] = [
  {
    id: 'req_981a4e21',
    timestamp: '12:28:44.201',
    method: 'POST',
    endpoint: '/v1/webhooks/stripe/payment_intent.succeeded',
    service: 'billing-worker',
    status: 200,
    durationMs: 14.2,
    payloadSizeKb: 3.4,
    ip: '54.187.205.235',
    headers: {
      'host': 'localhost:8080',
      'user-agent': 'Stripe/1.0 (+https://stripe.com/docs/webhooks)',
      'content-type': 'application/json; charset=utf-8',
      'stripe-signature': 't=1708324124,v1=9c84e9f3b7b212356c9a0b...',
      'x-kestrel-interception': 'ebpf-loopback-0.4ms',
    },
    requestBody: {
      id: "evt_3OnbH92eZvKYlo2C1gQfWXYZ",
      object: "event",
      api_version: "2023-10-16",
      created: 1708324124,
      type: "payment_intent.succeeded",
      data: {
        object: {
          id: "pi_3OnbH92eZvKYlo2C1",
          amount: 4900,
          currency: "usd",
          customer: "cus_Pq910Lkw28",
          status: "succeeded",
          payment_method_types: ["card"]
        }
      }
    },
    responseBody: {
      success: true,
      processed_at: "2026-08-19T12:28:44.215Z",
      invoice_id: "in_1NmbXYZ8912"
    },
    timing: { dns: 0.1, tcp: 0.3, tls: 0.0, ttfb: 12.8, download: 1.0, total: 14.2 },
    schemaValid: true
  },
  {
    id: 'req_872c109b',
    timestamp: '12:28:39.110',
    method: 'POST',
    endpoint: '/v1/webhooks/clerk/user.created',
    service: 'auth-gateway',
    status: 422,
    durationMs: 38.6,
    payloadSizeKb: 1.8,
    ip: '35.190.247.11',
    headers: {
      'host': 'localhost:8080',
      'user-agent': 'Clerk-Webhook-Dispatcher/2.1',
      'content-type': 'application/json',
      'svix-id': 'msg_2c9N0F93xK7a1',
      'svix-timestamp': '1708324119',
      'svix-signature': 'v1,k38N901Xm...'
    },
    requestBody: {
      data: {
        id: "user_2P9x81KL098",
        email_addresses: [
          { id: "idn_189281", email_address: "candidate@acdyon.dev", verification: { status: "verified" } }
        ],
        public_metadata: { role_id: 10482 }
      },
      object: "event",
      type: "user.created"
    },
    responseBody: {
      error: "Unprocessable Entity",
      message: "Schema validation failed: 'public_metadata.role_id' must be a UUID v4 string.",
      received_type: "number",
      code: "INVALID_FIELD_TYPE"
    },
    timing: { dns: 0.2, tcp: 0.4, tls: 0.0, ttfb: 37.1, download: 0.9, total: 38.6 },
    schemaValid: false,
    diff: [
      {
        field: 'public_metadata.role_id',
        expected: 'string (UUIDv4)',
        received: 'number (10482)',
        description: 'Webhook sender upgraded to integer ID, backend Zod parser threw error.'
      }
    ]
  },
  {
    id: 'req_551d023e',
    timestamp: '12:27:50.880',
    method: 'PUT',
    endpoint: '/sync/v3/shopify/inventory_levels',
    service: 'catalog-sync',
    status: 500,
    durationMs: 820.4,
    payloadSizeKb: 12.8,
    ip: '23.227.38.65',
    headers: {
      'host': 'localhost:8080',
      'user-agent': 'Shopify-Webhook-Client/3.0',
      'x-shopify-topic': 'inventory_levels/update'
    },
    requestBody: { inventory_item_id: 802819201, location_id: 4892019, available: -5 },
    responseBody: {
      error: "Internal Server Error",
      cause: "Database transaction lock timeout after 800ms awaiting inventory_mutex"
    },
    timing: { dns: 0.1, tcp: 0.3, tls: 0.0, ttfb: 819.0, download: 1.0, total: 820.4 },
    schemaValid: true
  }
];

const INITIAL_TUNNELS: TunnelEndpoint[] = [
  {
    id: 'tun_stripe_main',
    name: 'Stripe Billing Webhook Tunnel',
    subdomain: 'billing-hook-acdyon',
    publicUrl: 'https://billing-hook-acdyon.kestrel.relay/v1',
    targetPort: 8080,
    status: 'online',
    requestsCount: 481,
    avgLatencyMs: 14.8,
    createdAt: '2026-02-18',
    protocol: 'HTTPS'
  },
  {
    id: 'tun_clerk_auth',
    name: 'Clerk Auth & Session Dispatcher',
    subdomain: 'auth-clerk-local',
    publicUrl: 'https://auth-clerk-local.kestrel.relay/v1',
    targetPort: 3001,
    status: 'online',
    requestsCount: 194,
    avgLatencyMs: 38.2,
    createdAt: '2026-02-19',
    protocol: 'HTTPS'
  },
  {
    id: 'tun_ai_worker',
    name: 'LLM Streaming & WebSocket Gateway',
    subdomain: 'ai-socket-stream',
    publicUrl: 'wss://ai-socket-stream.kestrel.relay/stream',
    targetPort: 8787,
    status: 'idle',
    requestsCount: 62,
    avgLatencyMs: 8.4,
    createdAt: '2026-02-19',
    protocol: 'WS'
  }
];

const INITIAL_SCHEMAS: SchemaDefinition[] = [
  {
    id: 'sch_stripe_charge',
    name: 'Stripe PaymentIntent V3',
    routePattern: '/v1/webhooks/stripe/*',
    description: 'Strict validation for Stripe invoice and payment intent events',
    schemaJson: `{\n  "$schema": "http://json-schema.org/draft-07/schema#",\n  "type": "object",\n  "required": ["id", "object", "type", "data"],\n  "properties": {\n    "id": { "type": "string", "pattern": "^evt_" },\n    "type": { "type": "string" },\n    "data": { "type": "object" }\n  }\n}`,
    version: 'v3.2.0',
    strictMode: true,
    lastUpdated: '2026-02-18',
    mismatchesCount: 0
  },
  {
    id: 'sch_clerk_user',
    name: 'Clerk User Created & Updated',
    routePattern: '/v1/webhooks/clerk/*',
    description: 'Enforces UUIDv4 role_id metadata and verified email array structure',
    schemaJson: `{\n  "type": "object",\n  "required": ["data", "type"],\n  "properties": {\n    "type": { "enum": ["user.created", "user.updated"] },\n    "data": {\n      "type": "object",\n      "required": ["id", "email_addresses", "public_metadata"],\n      "properties": {\n        "public_metadata": {\n          "type": "object",\n          "required": ["role_id"],\n          "properties": {\n            "role_id": { "type": "string", "format": "uuid" }\n          }\n        }\n      }\n    }\n  }\n}`,
    version: 'v2.1.0',
    strictMode: true,
    lastUpdated: '2026-02-19',
    mismatchesCount: 3
  }
];

const INITIAL_ALERTS: AnomalyAlert[] = [
  {
    id: 'alt_latency_p99',
    name: 'High Local Execution Latency (> 200ms)',
    metric: 'latency',
    threshold: '200 ms',
    status: 'triggered',
    lastTriggered: '12:27:50 (Shopify Lock)',
    triggerCount: 4
  },
  {
    id: 'alt_schema_drift',
    name: 'Breaking Schema Type Mutation Alert',
    metric: 'schema_mismatch',
    threshold: '1 mismatch',
    status: 'triggered',
    lastTriggered: '12:28:39 (Clerk Role ID)',
    triggerCount: 8
  },
  {
    id: 'alt_server_error',
    name: '5xx Unhandled Server Error Rate',
    metric: 'status_5xx',
    threshold: '> 0 errors',
    status: 'active',
    lastTriggered: '12:27:50',
    triggerCount: 1
  }
];

const INITIAL_API_KEYS: ApiKey[] = [
  {
    id: 'key_prod_cli_99',
    name: 'Workstation Mac M3 CLI Token',
    prefix: 'kst_live_99',
    keyMasked: 'kst_live_99*****************38Fa',
    createdAt: '2026-01-20',
    lastUsed: '2 minutes ago',
    permissions: 'admin'
  },
  {
    id: 'key_ci_github_01',
    name: 'GitHub Actions Webhook Test Runner',
    prefix: 'kst_test_01',
    keyMasked: 'kst_test_01*****************78b1',
    createdAt: '2026-02-05',
    lastUsed: '1 hour ago',
    permissions: 'read-write'
  }
];

const TelemetryContext = createContext<TelemetryContextType | undefined>(undefined);

export const TelemetryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('traces');
  const [traces, setTraces] = useState<TraceRequest[]>(INITIAL_TRACES);
  const [selectedTraceId, setSelectedTraceId] = useState<string>(INITIAL_TRACES[0].id);
  const [tunnels, setTunnels] = useState<TunnelEndpoint[]>(INITIAL_TUNNELS);
  const [schemas, setSchemas] = useState<SchemaDefinition[]>(INITIAL_SCHEMAS);
  const [alerts, setAlerts] = useState<AnomalyAlert[]>(INITIAL_ALERTS);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>(INITIAL_API_KEYS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const selectedTrace = traces.find(t => t.id === selectedTraceId) || traces[0];

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = 'toast_' + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const replayTrace = (id: string) => {
    const trace = traces.find(t => t.id === id);
    if (!trace) return;

    addToast({
      title: 'Replaying Intercepted Webhook',
      description: `Re-dispatching ${trace.method} ${trace.endpoint} to localhost:${trace.headers['host'] || '8080'}`,
      type: 'info'
    });

    setTimeout(() => {
      const now = new Date();
      const timeString = now.toTimeString().split(' ')[0] + '.' + Math.floor(now.getMilliseconds());
      const replayed: TraceRequest = {
        ...trace,
        id: 'req_' + Math.random().toString(36).substring(2, 10),
        timestamp: timeString,
        durationMs: +(trace.durationMs * (0.8 + Math.random() * 0.4)).toFixed(1)
      };
      setTraces(prev => [replayed, ...prev]);
      setSelectedTraceId(replayed.id);

      addToast({
        title: 'Webhook Replay Finished',
        description: `Status: ${replayed.status} (${replayed.durationMs}ms)`,
        type: replayed.status >= 400 ? 'warning' : 'success'
      });
    }, 500);
  };

  const clearTraces = () => {
    setTraces([]);
    addToast({ title: 'Traces Cleared', description: 'SQLite ring buffer reset.', type: 'info' });
  };

  const createTunnel = (name: string, port: number) => {
    const sub = name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Math.floor(Math.random() * 899 + 100);
    const newTunnel: TunnelEndpoint = {
      id: 'tun_' + Math.random().toString(36).substring(2, 9),
      name,
      subdomain: sub,
      publicUrl: `https://${sub}.kestrel.relay/v1`,
      targetPort: port,
      status: 'online',
      requestsCount: 0,
      avgLatencyMs: 0,
      createdAt: new Date().toISOString().split('T')[0],
      protocol: 'HTTPS'
    };
    setTunnels(prev => [newTunnel, ...prev]);
    addToast({
      title: 'Tunnel Created & Active',
      description: `${newTunnel.publicUrl} -> localhost:${port}`,
      type: 'success'
    });
  };

  const toggleTunnelStatus = (id: string) => {
    setTunnels(prev => prev.map(tun => {
      if (tun.id === id) {
        const nextStatus = tun.status === 'online' ? 'offline' : 'online';
        addToast({
          title: `Tunnel ${tun.name}`,
          description: `Status changed to ${nextStatus}`,
          type: nextStatus === 'online' ? 'success' : 'warning'
        });
        return { ...tun, status: nextStatus };
      }
      return tun;
    }));
  };

  const deleteTunnel = (id: string) => {
    setTunnels(prev => prev.filter(t => t.id !== id));
    addToast({ title: 'Tunnel Deleted', type: 'info' });
  };

  const addSchema = (name: string, route: string, schemaJson: string) => {
    const newSchema: SchemaDefinition = {
      id: 'sch_' + Math.random().toString(36).substring(2, 9),
      name,
      routePattern: route,
      description: 'Custom registered validation schema',
      schemaJson,
      version: 'v1.0.0',
      strictMode: true,
      lastUpdated: new Date().toISOString().split('T')[0],
      mismatchesCount: 0
    };
    setSchemas(prev => [newSchema, ...prev]);
    addToast({ title: 'Schema Registered', description: `Bound to route: ${route}`, type: 'success' });
  };

  const deleteSchema = (id: string) => {
    setSchemas(prev => prev.filter(s => s.id !== id));
    addToast({ title: 'Schema Removed', type: 'info' });
  };

  const toggleAlert = (id: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        const next = a.status === 'muted' ? 'active' : 'muted';
        addToast({ title: `${a.name}`, description: `Alert status: ${next}`, type: 'info' });
        return { ...a, status: next };
      }
      return a;
    }));
  };

  const createApiKey = (name: string, permissions: 'read-only' | 'read-write' | 'admin'): string => {
    const randomHex = Array.from({ length: 24 }).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const raw = `kst_live_${randomHex}`;
    const newKey: ApiKey = {
      id: 'key_' + Math.random().toString(36).substring(2, 9),
      name,
      prefix: raw.substring(0, 11),
      keyMasked: raw.substring(0, 11) + '*****************' + raw.substring(raw.length - 4),
      rawKey: raw,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsed: 'Just now',
      permissions
    };
    setApiKeys(prev => [newKey, ...prev]);
    addToast({ title: 'API Key Created', description: 'Copy and store your secret token safely.', type: 'success' });
    return raw;
  };

  const revokeApiKey = (id: string) => {
    setApiKeys(prev => prev.filter(k => k.id !== id));
    addToast({ title: 'API Key Revoked', description: 'Token invalidated immediately.', type: 'warning' });
  };

  const dispatchSimulatedWebhook = (serviceType = 'github') => {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0] + '.' + Math.floor(now.getMilliseconds());
    const randomId = 'req_' + Math.random().toString(36).substring(2, 10);

    let newTrace: TraceRequest;

    if (serviceType === 'github') {
      newTrace = {
        id: randomId,
        timestamp: timeString,
        method: 'POST',
        endpoint: '/v1/webhooks/github/push_event',
        service: 'ci-worker',
        status: 200,
        durationMs: 8.7,
        payloadSizeKb: 4.2,
        ip: '140.82.112.4',
        headers: {
          'host': 'localhost:8080',
          'user-agent': 'GitHub-Hookshot/3c480a1',
          'x-github-event': 'push',
          'x-github-delivery': '720b0800-ec52-11ee-826c-d87211119c4d',
          'x-hub-signature-256': 'sha256=4f2d718919...'
        },
        requestBody: {
          ref: "refs/heads/main",
          commits: [{ id: "882194c", message: "feat: zero-latency webhook buffer", author: "Acdyon Engineer" }]
        },
        responseBody: { dispatched_jobs: 2, queue_latency_ms: 0.8, acknowledged: true },
        timing: { dns: 0.1, tcp: 0.2, tls: 0.0, ttfb: 7.9, download: 0.5, total: 8.7 },
        schemaValid: true
      };
    } else {
      newTrace = {
        id: randomId,
        timestamp: timeString,
        method: 'POST',
        endpoint: '/v1/webhooks/resend/email.delivered',
        service: 'notifications-svc',
        status: 200,
        durationMs: 11.4,
        payloadSizeKb: 2.1,
        ip: '76.76.21.21',
        headers: {
          'host': 'localhost:8080',
          'user-agent': 'Resend-Webhook-Engine/1.0',
          'svix-signature': 'v1,9921fa81...'
        },
        requestBody: {
          type: "email.delivered",
          data: { to: ["engineer@acdyon.dev"], subject: "Deployment complete" }
        },
        responseBody: { status: "received", recorded_at: new Date().toISOString() },
        timing: { dns: 0.1, tcp: 0.2, tls: 0.0, ttfb: 10.6, download: 0.5, total: 11.4 },
        schemaValid: true
      };
    }

    setTraces(prev => [newTrace, ...prev]);
    setSelectedTraceId(newTrace.id);
    addToast({
      title: `Inbound Webhook Received (${newTrace.service})`,
      description: `${newTrace.method} ${newTrace.endpoint} -> 200 OK (${newTrace.durationMs}ms)`,
      type: 'success'
    });
  };

  return (
    <TelemetryContext.Provider
      value={{
        activeTab,
        setActiveTab,
        traces,
        selectedTraceId,
        setSelectedTraceId,
        selectedTrace,
        replayTrace,
        clearTraces,
        tunnels,
        createTunnel,
        toggleTunnelStatus,
        deleteTunnel,
        schemas,
        addSchema,
        deleteSchema,
        alerts,
        toggleAlert,
        apiKeys,
        createApiKey,
        revokeApiKey,
        dispatchSimulatedWebhook,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </TelemetryContext.Provider>
  );
};

export const useTelemetry = () => {
  const context = useContext(TelemetryContext);
  if (!context) {
    throw new Error('useTelemetry must be used within a TelemetryProvider');
  }
  return context;
};
