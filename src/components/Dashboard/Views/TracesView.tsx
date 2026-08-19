import React, { useState } from 'react';
import { useTelemetry } from '../../../context/TelemetryContext';
import { 
  Search, RefreshCw, CheckCircle2, AlertTriangle, XCircle, 
  Clock, Copy, Check, Terminal, Code2, FileDiff, Layers, ShieldCheck, 
  Sparkles, Trash2, Cpu 
} from 'lucide-react';
import { StatusCode, TraceRequest } from '../../../types/telemetry';

export const TracesView: React.FC = () => {
  const { 
    traces, 
    selectedTraceId, 
    setSelectedTraceId, 
    selectedTrace, 
    replayTrace, 
    clearTraces, 
    dispatchSimulatedWebhook,
    addToast 
  } = useTelemetry();

  const [activeTab, setActiveTab] = useState<'diff' | 'payload' | 'headers' | 'timing' | 'curl'>('diff');
  const [statusFilter, setStatusFilter] = useState<'ALL' | '2xx' | '4xx' | '5xx'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCurl, setCopiedCurl] = useState(false);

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
    if (!trace) return '';
    const headersStr = Object.entries(trace.headers || {})
      .map(([k, v]) => `  -H "${k}: ${v}"`)
      .join(' \\\n');
    const bodyStr = JSON.stringify(trace.requestBody, null, 2);
    return `curl -X ${trace.method} http://localhost:8080${trace.endpoint} \\\n${headersStr} \\\n  -d '${bodyStr}'`;
  };

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(generateCurl(selectedTrace));
    setCopiedCurl(true);
    addToast({ title: 'cURL Command Copied', description: 'Paste in terminal to re-send.', type: 'info' });
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Fast Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Cpu className="w-6 h-6 text-[#1ed760]" />
            <span>Local Telemetry Workbench</span>
          </h2>
          <p className="text-xs text-[#b3b3b3] mt-1">
            Real-time loopback proxy packet stream with in-memory eBPF tapping & schema validation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatchSimulatedWebhook('github')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simulate Inbound Webhook</span>
          </button>

          <button
            onClick={clearTraces}
            className="p-2 rounded-full bg-[#181818] hover:bg-[#282828] text-[#b3b3b3] hover:text-rose-400 border border-[#282828] transition-colors cursor-pointer"
            title="Clear buffer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split Workbench Container */}
      <div className="rounded-3xl border border-[#282828] bg-[#121212] shadow-2xl shadow-black/80 overflow-hidden">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          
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
                  placeholder="Filter by route or status..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-full bg-[#181818] border border-[#282828] text-white placeholder-[#727272] focus:outline-none focus:border-[#1ed760] focus:ring-1 focus:ring-[#1ed760]"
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
            <div className="flex-1 overflow-y-auto divide-y divide-[#282828]/60 max-h-[520px]">
              {filteredTraces.length === 0 ? (
                <div className="p-12 text-center text-xs text-[#727272]">
                  No traces in local buffer. Click "Simulate Inbound Webhook" to send a sample payload.
                </div>
              ) : (
                filteredTraces.map((trace) => {
                  const isSelected = trace.id === selectedTraceId;
                  return (
                    <button
                      key={trace.id}
                      onClick={() => setSelectedTraceId(trace.id)}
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
            
            {/* Trace Header & Actions */}
            <div className="flex flex-wrap items-center justify-between border-b border-[#282828] px-4 py-2.5 bg-[#181818]/60 gap-2">
              <div className="flex items-center gap-1 text-xs font-semibold overflow-x-auto">
                <button
                  onClick={() => setActiveTab('diff')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'diff'
                      ? 'bg-[#1ed760] text-black font-bold'
                      : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                  }`}
                >
                  <FileDiff className="w-3.5 h-3.5" />
                  <span>Schema Diff</span>
                </button>

                <button
                  onClick={() => setActiveTab('payload')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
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
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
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
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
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
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'curl'
                      ? 'bg-[#1ed760] text-black font-bold'
                      : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>cURL</span>
                </button>
              </div>

              {/* 1-Click Replay Button */}
              {selectedTrace && (
                <button
                  onClick={() => replayTrace(selectedTrace.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] hover:bg-[#282828] text-white hover:text-[#1ed760] border border-[#282828] hover:border-[#1ed760]/40 text-xs font-mono font-bold transition-all cursor-pointer ml-auto"
                >
                  <RefreshCw className="w-3 h-3 text-[#1ed760]" />
                  <span>Replay</span>
                </button>
              )}
            </div>

            {/* Content Body */}
            <div className="flex-1 p-5 overflow-y-auto max-h-[520px]">
              {selectedTrace ? (
                <>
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

                  {activeTab === 'payload' && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">Inbound Request Body</span>
                          <span className="text-[11px] font-mono text-[#727272]">{selectedTrace.payloadSizeKb} KB</span>
                        </div>
                        <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-[#1ed760] font-mono text-xs overflow-x-auto">
                          {JSON.stringify(selectedTrace.requestBody, null, 2)}
                        </pre>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">Local Service Response ({selectedTrace.status})</span>
                          <span className="text-[11px] font-mono text-[#727272]">{selectedTrace.durationMs} ms</span>
                        </div>
                        <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-white font-mono text-xs overflow-x-auto">
                          {JSON.stringify(selectedTrace.responseBody, null, 2)}
                        </pre>
                      </div>
                    </div>
                  )}

                  {activeTab === 'headers' && (
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider mb-2 font-mono">HTTP Request Headers</div>
                      <div className="rounded-2xl border border-[#282828] overflow-hidden divide-y divide-[#282828]">
                        {Object.entries(selectedTrace.headers || {}).map(([key, val]) => (
                          <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 text-xs font-mono bg-[#181818]">
                            <span className="text-[#1ed760] font-bold">{key}</span>
                            <span className="text-[#b3b3b3] truncate max-w-sm sm:max-w-md">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'timing' && (
                    <div className="space-y-4">
                      <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">Microsecond Network Timing Waterfall</div>
                      <div className="p-5 rounded-2xl bg-black border border-[#282828] space-y-3.5 font-mono text-xs text-white">
                        <div className="flex justify-between text-[#b3b3b3] text-[11px]">
                          <span>DNS: {selectedTrace.timing?.dns}ms</span>
                          <span>TCP: {selectedTrace.timing?.tcp}ms</span>
                          <span>TTFB: {selectedTrace.timing?.ttfb}ms</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-[#181818] overflow-hidden flex">
                          <div style={{ width: '4%' }} className="bg-[#1db954]/50" title="DNS" />
                          <div style={{ width: '6%' }} className="bg-[#1db954]/70" title="TCP" />
                          <div style={{ width: '80%' }} className="bg-[#1ed760]" title="TTFB" />
                          <div style={{ width: '10%' }} className="bg-[#1fdf64]" title="Download" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'curl' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">Exact Reproducible cURL Command</span>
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
                </>
              ) : (
                <div className="p-12 text-center text-xs text-[#727272]">Select a trace from the left pane to inspect.</div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
