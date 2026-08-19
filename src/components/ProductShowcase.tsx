import React, { useState } from 'react';
import { 
  Search, CheckCircle2, AlertTriangle, XCircle, 
  Clock, Copy, Check, Terminal, Code2, 
  FileDiff, Layers, Cpu, ShieldCheck, Sparkles 
} from 'lucide-react';
import { TraceRequest, StatusCode } from '../types/telemetry';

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
    timing: {
      dns: 0.1,
      tcp: 0.3,
      tls: 0.0,
      ttfb: 12.8,
      download: 1.0,
      total: 14.2
    },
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
          {
            id: "idn_189281",
            email_address: "candidate@acdyon.dev",
            verification: { status: "verified" }
          }
        ],
        public_metadata: {
          role_id: 10482 // Expected UUID string, got integer
        }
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
    timing: {
      dns: 0.2,
      tcp: 0.4,
      tls: 0.0,
      ttfb: 37.1,
      download: 0.9,
      total: 38.6
    },
    schemaValid: false,
    diff: [
      {
        field: 'public_metadata.role_id',
        expected: 'string (UUIDv4: e.g. "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d")',
        received: 'number (10482)',
        description: 'Webhook sender upgraded to int ID, backend parser threw ZodError.'
      }
    ]
  },
  {
    id: 'req_663f901a',
    timestamp: '12:28:22.045',
    method: 'POST',
    endpoint: '/v1/events/slack/app_mention',
    service: 'slack-bot',
    status: 401,
    durationMs: 4.1,
    payloadSizeKb: 1.1,
    ip: '54.210.12.98',
    headers: {
      'host': 'localhost:8080',
      'user-agent': 'Slackbot 1.0 (+https://api.slack.com/robots)',
      'content-type': 'application/json',
      'x-slack-request-timestamp': '1708323800', // Stale timestamp > 5 min
      'x-slack-signature': 'v0=a211b4d2c4e2...'
    },
    requestBody: {
      token: "gIkuvaNzQIHg97ATvDxqgjtO",
      team_id: "T0001",
      event: {
        type: "app_mention",
        user: "U012ABCDEF",
        text: "<@U0123> run diagnosis for cluster-us-east",
        ts: "1708323800.000200",
        channel: "C012AB3CD"
      },
      type: "event_callback"
    },
    responseBody: {
      error: "Unauthorized",
      detail: "Signature timestamp expired (> 300s clock drift between Slack replay & localhost)."
    },
    timing: {
      dns: 0.1,
      tcp: 0.2,
      tls: 0.0,
      ttfb: 3.6,
      download: 0.2,
      total: 4.1
    },
    schemaValid: true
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
      'x-shopify-topic': 'inventory_levels/update',
      'x-shopify-shop-domain': 'acdyon-store.myshopify.com'
    },
    requestBody: {
      inventory_item_id: 802819201,
      location_id: 4892019,
      available: -5,
      updated_at: "2026-08-19T12:27:50Z"
    },
    responseBody: {
      error: "Internal Server Error",
      cause: "Database transaction lock timeout after 800ms awaiting inventory_mutex",
      stack_hint: "src/services/inventory.ts:142 (acquireLockWithTimeout)"
    },
    timing: {
      dns: 0.1,
      tcp: 0.3,
      tls: 0.0,
      ttfb: 819.0,
      download: 1.0,
      total: 820.4
    },
    schemaValid: true
  }
];

export const ProductShowcase: React.FC = () => {
  const [traces, setTraces] = useState<TraceRequest[]>(INITIAL_TRACES);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_TRACES[1].id);
  const [activeTab, setActiveTab] = useState<'payload' | 'diff' | 'headers' | 'timing' | 'curl'>('diff');
  const [statusFilter, setStatusFilter] = useState<'ALL' | '2xx' | '4xx' | '5xx'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const selectedTrace = traces.find(t => t.id === selectedId) || traces[0];

  // Filter traces based on status and search query
  const filteredTraces = traces.filter(t => {
    const matchesQuery = t.endpoint.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.status.toString().includes(searchQuery);
    
    if (!matchesQuery) return false;
    if (statusFilter === '2xx') return t.status >= 200 && t.status < 300;
    if (statusFilter === '4xx') return t.status >= 400 && t.status < 500;
    if (statusFilter === '5xx') return t.status >= 500;
    return true;
  });

  // Action: Simulate a live synthetic incoming webhook
  const handleSimulateWebhook = () => {
    setIsSimulating(true);

    setTimeout(() => {
      const now = new Date();
      const timeString = now.toTimeString().split(' ')[0] + '.' + Math.floor(now.getMilliseconds());
      const randomId = 'req_' + Math.random().toString(36).substring(2, 10);
      
      const newTrace: TraceRequest = {
        id: randomId,
        timestamp: timeString,
        method: 'POST',
        endpoint: '/v1/webhooks/github/push_event',
        service: 'ci-webhook-worker',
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
          before: "6113728f44142d6b327b2e14b",
          after: "882194c733f11902bb1479d20",
          repository: {
            name: "acdyon-core-platform",
            full_name: "acdyon/acdyon-core-platform",
            private: true
          },
          commits: [
            {
              id: "882194c733f11902bb1479d20",
              message: "feat: zero-latency webhook buffer with memory ring",
              author: { name: "Acdyon Lead Engineer", email: "engineer@acdyon.dev" }
            }
          ]
        },
        responseBody: {
          dispatched_jobs: 3,
          queue_latency_ms: 0.9,
          acknowledged: true
        },
        timing: {
          dns: 0.1,
          tcp: 0.2,
          tls: 0.0,
          ttfb: 7.9,
          download: 0.5,
          total: 8.7
        },
        schemaValid: true
      };

      setTraces(prev => [newTrace, ...prev]);
      setSelectedId(newTrace.id);
      setActiveTab('payload');
      setIsSimulating(false);
    }, 600);
  };

  const getStatusBadge = (status: StatusCode) => {
    if (status >= 200 && status < 300) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#1ed760]/15 text-[#1ed760] border border-[#1ed760]/30">
          <CheckCircle2 className="w-3 h-3" />
          {status}
        </span>
      );
    }
    if (status >= 400 && status < 500) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
          <AlertTriangle className="w-3 h-3" />
          {status}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
        <XCircle className="w-3 h-3" />
        {status}
      </span>
    );
  };

  const generateCurl = (trace: TraceRequest) => {
    const headersStr = Object.entries(trace.headers)
      .map(([k, v]) => `  -H "${k}: ${v}"`)
      .join(' \\\n');
    const bodyStr = JSON.stringify(trace.requestBody, null, 2);
    return `curl -X ${trace.method} http://localhost:8080${trace.endpoint} \\\n${headersStr} \\\n  -d '${bodyStr}'`;
  };

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(generateCurl(selectedTrace));
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <section id="workbench" className="py-12 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1ed760]/10 border border-[#1ed760]/30 text-xs font-mono text-[#1ed760] mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Live Product Workbench</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Not a screenshot. A live developer sandbox.
          </h2>
          <p className="mt-3 text-[#b3b3b3] text-sm sm:text-base">
            Click any intercepted trace below to inspect raw payloads, compare schema diffs in real time, or trigger a live synthetic webhook.
          </p>
        </div>

        {/* The Product UI Container (Spotify Dark Window) */}
        <div className="rounded-2xl border border-[#282828] bg-[#121212] shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-2xl">
          
          {/* Top Workbench Window Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#282828] bg-[#181818]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 mr-2">
                <div className="w-3 h-3 rounded-full bg-[#282828] hover:bg-rose-500/80 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-[#282828] hover:bg-amber-500/80 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-[#282828] hover:bg-[#1ed760] transition-colors" />
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-[#282828] text-xs font-mono text-[#b3b3b3]">
                <span className="w-2 h-2 rounded-full bg-[#1ed760] animate-pulse" />
                <span>localhost:8080 (Listening)</span>
              </div>
            </div>

            {/* Live Interactive Trigger Button (Spotify Green Pill) */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleSimulateWebhook}
                disabled={isSimulating}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 disabled:opacity-50 shadow-md shadow-[#1ed760]/20 active:scale-95 transition-all cursor-pointer"
              >
                <Sparkles className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                <span>{isSimulating ? 'Dispatching...' : 'Simulate Inbound Webhook'}</span>
              </button>
            </div>
          </div>

          {/* Workbench Grid Layout: Left Trace List (5 Cols) + Right Detail Inspector (7 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
            
            {/* LEFT PANE: Intercepted Request Stream */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#282828] flex flex-col bg-[#121212]">
              
              {/* Search & Filter Header */}
              <div className="p-3.5 border-b border-[#282828] space-y-2.5 bg-black/40">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#727272]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by route or service..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-full bg-[#181818] border border-[#282828] text-white placeholder-[#727272] focus:outline-none focus:border-[#1ed760] focus:ring-1 focus:ring-[#1ed760] transition-all"
                  />
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 text-[11px] font-mono">
                  {(['ALL', '2xx', '4xx', '5xx'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setStatusFilter(filter)}
                      className={`px-3 py-0.5 rounded-full transition-all cursor-pointer ${
                        statusFilter === filter
                          ? 'bg-[#1ed760] text-black font-bold shadow-sm shadow-[#1ed760]/20'
                          : 'text-[#b3b3b3] hover:bg-[#181818] hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                  <span className="ml-auto text-[#727272] text-[10px]">
                    {filteredTraces.length} recorded
                  </span>
                </div>
              </div>

              {/* Trace List Items */}
              <div className="flex-1 overflow-y-auto divide-y divide-[#282828]/60 max-h-[480px]">
                {filteredTraces.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#727272]">
                    No traces matched your filter.
                  </div>
                ) : (
                  filteredTraces.map((trace) => {
                    const isSelected = trace.id === selectedTrace.id;
                    return (
                      <button
                        key={trace.id}
                        onClick={() => setSelectedId(trace.id)}
                        className={`w-full text-left p-3.5 transition-all flex flex-col gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1ed760]/10 border-l-4 border-[#1ed760]'
                            : 'hover:bg-[#181818]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 overflow-hidden">
                            <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded bg-[#282828] text-white">
                              {trace.method}
                            </span>
                            <span className={`text-xs font-mono font-medium truncate ${isSelected ? 'text-[#1ed760]' : 'text-white'}`}>
                              {trace.endpoint}
                            </span>
                          </div>
                          {getStatusBadge(trace.status)}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#b3b3b3] font-mono">
                          <span className="flex items-center gap-1 text-[10px] text-[#727272]">
                            <Clock className="w-3 h-3" />
                            {trace.timestamp}
                          </span>
                          <div className="flex items-center gap-2">
                            <span>{trace.durationMs}ms</span>
                            <span>{trace.payloadSizeKb}kb</span>
                          </div>
                        </div>

                        {!trace.schemaValid && (
                          <div className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                            <AlertTriangle className="w-3 h-3 shrink-0" />
                            <span className="truncate">Schema Mismatch Detected</span>
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* RIGHT PANE: Deep Trace Inspector */}
            <div className="lg:col-span-7 flex flex-col bg-[#121212]">
              
              {/* Trace Inspector Sub-navigation Tabs */}
              <div className="flex items-center justify-between border-b border-[#282828] px-4 py-2 bg-[#181818]/60">
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('diff')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      activeTab === 'diff'
                        ? 'bg-[#1ed760] text-black font-bold'
                        : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                    }`}
                  >
                    <FileDiff className="w-3.5 h-3.5" />
                    <span>Schema Diff</span>
                    {!selectedTrace.schemaValid && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('payload')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      activeTab === 'payload'
                        ? 'bg-[#1ed760] text-black font-bold'
                        : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Payload</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('headers')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      activeTab === 'headers'
                        ? 'bg-[#1ed760] text-black font-bold'
                        : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Headers</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('timing')}
                    className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      activeTab === 'timing'
                        ? 'bg-[#1ed760] text-black font-bold'
                        : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Timing</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('curl')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      activeTab === 'curl'
                        ? 'bg-[#1ed760] text-black font-bold'
                        : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>cURL</span>
                  </button>
                </div>

                <span className="text-[11px] font-mono text-[#727272] hidden sm:inline-block">
                  {selectedTrace.id}
                </span>
              </div>

              {/* Inspector Content Area */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto max-h-[500px]">
                
                {/* TAB 1: SCHEMA DIFF VIEW */}
                {activeTab === 'diff' && (
                  <div className="space-y-4">
                    {selectedTrace.schemaValid ? (
                      <div className="p-4 rounded-2xl bg-[#1ed760]/10 border border-[#1ed760]/30 text-[#1ed760] text-xs flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-[#1ed760] shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-sm text-white">Payload Schema Matches 100%</div>
                          <p className="mt-1 text-[#b3b3b3] text-xs leading-relaxed">
                            No field regressions or type mutations detected against your registered TypeScript / Zod definition.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-3">
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-bold text-sm text-white">Schema Incompatibility Detected</div>
                            <p className="mt-0.5 text-[#b3b3b3] text-xs">
                              The upstream webhook payload mutated a data type without warning:
                            </p>
                          </div>
                        </div>

                        {selectedTrace.diff?.map((d, i) => (
                          <div key={i} className="p-4 rounded-2xl bg-black border border-[#282828] text-white font-mono text-xs space-y-2.5">
                            <div className="text-[#1ed760] font-bold">{d.field}</div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                              <div className="p-3 rounded-xl bg-[#181818] border border-[#1ed760]/30 text-[#1ed760]">
                                <div className="text-[10px] text-[#1ed760] font-bold uppercase mb-1">Expected Schema</div>
                                <code>{d.expected}</code>
                              </div>
                              <div className="p-3 rounded-xl bg-[#181818] border border-rose-500/30 text-rose-400">
                                <div className="text-[10px] text-rose-400 font-bold uppercase mb-1">Received in Payload</div>
                                <code>{d.received}</code>
                              </div>
                            </div>
                            <p className="text-[11px] text-[#b3b3b3] pt-1 font-sans">{d.description}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick Raw Preview */}
                    <div className="mt-4">
                      <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider mb-2 font-mono">
                        Intercepted Payload Preview
                      </div>
                      <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-[#1ed760] font-mono text-xs overflow-x-auto">
                        {JSON.stringify(selectedTrace.requestBody, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}

                {/* TAB 2: FULL PAYLOAD & RESPONSE VIEW */}
                {activeTab === 'payload' && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">
                          Inbound Request Body
                        </span>
                        <span className="text-[11px] font-mono text-[#727272]">
                          {selectedTrace.payloadSizeKb} KB
                        </span>
                      </div>
                      <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-[#1ed760] font-mono text-xs overflow-x-auto">
                        {JSON.stringify(selectedTrace.requestBody, null, 2)}
                      </pre>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">
                          Local Service Response ({selectedTrace.status})
                        </span>
                        <span className="text-[11px] font-mono text-[#727272]">
                          {selectedTrace.durationMs} ms
                        </span>
                      </div>
                      <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-white font-mono text-xs overflow-x-auto">
                        {JSON.stringify(selectedTrace.responseBody, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}

                {/* TAB 3: HEADERS VIEW */}
                {activeTab === 'headers' && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider mb-2 font-mono">
                      HTTP Request Headers
                    </div>
                    <div className="rounded-2xl border border-[#282828] overflow-hidden divide-y divide-[#282828]">
                      {Object.entries(selectedTrace.headers).map(([key, val]) => (
                        <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 text-xs font-mono bg-[#181818]">
                          <span className="text-[#1ed760] font-bold">{key}</span>
                          <span className="text-[#b3b3b3] truncate max-w-sm sm:max-w-md">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: TIMING BREAKDOWN VIEW */}
                {activeTab === 'timing' && (
                  <div className="space-y-4">
                    <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">
                      Microsecond Network Timing Waterfall
                    </div>

                    <div className="p-5 rounded-2xl bg-black border border-[#282828] space-y-3.5 font-mono text-xs text-white">
                      <div className="flex justify-between text-[#b3b3b3] text-[11px]">
                        <span>DNS: {selectedTrace.timing.dns}ms</span>
                        <span>TCP: {selectedTrace.timing.tcp}ms</span>
                        <span>TTFB: {selectedTrace.timing.ttfb}ms</span>
                      </div>

                      {/* Visual Timing Waterfall Bar */}
                      <div className="w-full h-3 rounded-full bg-[#181818] overflow-hidden flex">
                        <div style={{ width: '4%' }} className="bg-[#1db954]/50" title="DNS" />
                        <div style={{ width: '6%' }} className="bg-[#1db954]/70" title="TCP Handshake" />
                        <div style={{ width: '80%' }} className="bg-[#1ed760]" title="TTFB Server Processing" />
                        <div style={{ width: '10%' }} className="bg-[#1fdf64]" title="Content Download" />
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px]">
                        <div className="p-2.5 rounded-xl bg-[#181818] border border-[#282828]">
                          <div className="text-[#1ed760] font-bold">DNS</div>
                          <div>{selectedTrace.timing.dns} ms</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#181818] border border-[#282828]">
                          <div className="text-[#1ed760] font-bold">TCP</div>
                          <div>{selectedTrace.timing.tcp} ms</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#181818] border border-[#282828]">
                          <div className="text-[#1ed760] font-bold">TTFB</div>
                          <div>{selectedTrace.timing.ttfb} ms</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#181818] border border-[#282828]">
                          <div className="text-[#1ed760] font-bold">Total</div>
                          <div>{selectedTrace.timing.total} ms</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 5: cURL REPLAY GENERATOR */}
                {activeTab === 'curl' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">
                        Exact Reproducible cURL Command
                      </span>
                      <button
                        onClick={handleCopyCurl}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold font-mono bg-[#1ed760] text-black hover:bg-[#1fdf64] transition-all cursor-pointer"
                      >
                        {copiedCurl ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCurl ? 'Copied' : 'Copy cURL'}</span>
                      </button>
                    </div>
                    <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-[#1ed760] font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {generateCurl(selectedTrace)}
                    </pre>
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
