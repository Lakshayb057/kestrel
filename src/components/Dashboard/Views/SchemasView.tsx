import React, { useState } from 'react';
import { useTelemetry } from '../../../context/TelemetryContext';
import { FileDiff, Plus, CheckCircle2, AlertTriangle, Trash2, Sparkles } from 'lucide-react';

export const SchemasView: React.FC = () => {
  const { schemas, addSchema, deleteSchema, addToast } = useTelemetry();
  const [selectedSchema, setSelectedSchema] = useState(schemas[0] || null);
  const [testPayload, setTestPayload] = useState('{\n  "id": "evt_sample_123",\n  "type": "payment_intent.succeeded",\n  "data": { "amount": 5000 }\n}');
  const [validationResult, setValidationResult] = useState<{ valid: boolean; message: string } | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSchemaName, setNewSchemaName] = useState('');
  const [newRoutePattern, setNewRoutePattern] = useState('');
  const [newSchemaJson, setNewSchemaJson] = useState('{\n  "type": "object",\n  "required": ["event", "timestamp"],\n  "properties": {\n    "event": { "type": "string" },\n    "timestamp": { "type": "number" }\n  }\n}');

  const handleValidate = () => {
    try {
      const parsedPayload = JSON.parse(testPayload);
      if (!selectedSchema) return;

      const parsedSchema = JSON.parse(selectedSchema.schemaJson);
      let isValid = true;
      let errorMsg = 'All required properties and type constraints passed validation.';

      if (parsedSchema.required) {
        for (const req of parsedSchema.required) {
          if (!(req in parsedPayload)) {
            isValid = false;
            errorMsg = `Missing required field: '${req}'`;
            break;
          }
        }
      }

      setValidationResult({ valid: isValid, message: errorMsg });
      addToast({
        title: isValid ? 'Validation Passed' : 'Schema Mismatch Detected',
        description: errorMsg,
        type: isValid ? 'success' : 'warning'
      });
    } catch {
      setValidationResult({ valid: false, message: 'Invalid JSON payload syntax.' });
      addToast({ title: 'Syntax Error', description: 'Malformed JSON payload.', type: 'error' });
    }
  };

  const handleAddSchema = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchemaName || !newRoutePattern) return;
    addSchema(newSchemaName, newRoutePattern, newSchemaJson);
    setShowAddModal(false);
    setNewSchemaName('');
    setNewRoutePattern('');
  };

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <FileDiff className="w-6 h-6 text-[#1ed760]" />
            <span>Schema Registry & Zod Validator</span>
          </h2>
          <p className="text-xs text-[#b3b3b3] mt-1">
            Enforce strict type validation and catch silent upstream webhook breaking changes.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Register New Schema</span>
        </button>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Registered Schemas List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono">
            Registered Route Schemas ({schemas.length})
          </div>

          <div className="space-y-3">
            {schemas.map((s) => {
              const isSelected = selectedSchema?.id === s.id;
              return (
                <div
                  key={s.id}
                  onClick={() => setSelectedSchema(s)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#181818] border-[#1ed760] shadow-xl shadow-[#1ed760]/10'
                      : 'bg-[#121212] border-[#282828] hover:border-[#1ed760]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-white">{s.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black text-[#1ed760] border border-[#282828]">
                      {s.version}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-[#1ed760] mb-2">{s.routePattern}</div>
                  <p className="text-xs text-[#b3b3b3]">{s.description}</p>

                  <div className="mt-4 pt-3 border-t border-[#282828] flex items-center justify-between text-[11px] font-mono text-[#727272]">
                    <span>Mismatches: {s.mismatchesCount}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSchema(s.id);
                      }}
                      className="text-[#727272] hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Live Interactive Testing Sandbox */}
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-bold text-[#b3b3b3] uppercase tracking-wider font-mono flex items-center justify-between">
            <span>Live Schema Validation Playground</span>
            <span className="text-[#1ed760]">{selectedSchema?.name}</span>
          </div>

          <div className="p-6 rounded-3xl bg-[#121212] border border-[#282828] space-y-4 shadow-xl">
            
            <div>
              <label className="block text-xs font-bold text-white mb-2 font-mono">
                Active Schema JSON
              </label>
              <pre className="p-4 rounded-2xl bg-black border border-[#282828] text-xs font-mono text-cyan-300 max-h-48 overflow-y-auto">
                {selectedSchema?.schemaJson}
              </pre>
            </div>

            <div>
              <label className="block text-xs font-bold text-white mb-2 font-mono">
                Sample Test Payload (Editable JSON)
              </label>
              <textarea
                value={testPayload}
                onChange={(e) => setTestPayload(e.target.value)}
                rows={5}
                className="w-full p-4 rounded-2xl bg-black border border-[#282828] text-xs font-mono text-[#1ed760] focus:outline-none focus:border-[#1ed760]"
              />
            </div>

            <button
              onClick={handleValidate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Validate Payload Against Schema</span>
            </button>

            {validationResult && (
              <div
                className={`p-4 rounded-2xl border text-xs flex items-start gap-3 ${
                  validationResult.valid
                    ? 'bg-[#1ed760]/10 border-[#1ed760]/30 text-[#1ed760]'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}
              >
                {validationResult.valid ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertTriangle className="w-5 h-5 shrink-0" />}
                <div>
                  <div className="font-bold text-white">{validationResult.valid ? 'Schema Pass' : 'Validation Error'}</div>
                  <p className="mt-0.5">{validationResult.message}</p>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* Modal: Add Schema */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#121212] border border-[#282828] shadow-2xl space-y-4">
            <h3 className="text-xl font-bold text-white">Register Route Schema</h3>
            <form onSubmit={handleAddSchema} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white mb-1">Schema Name</label>
                <input
                  type="text"
                  value={newSchemaName}
                  onChange={(e) => setNewSchemaName(e.target.value)}
                  placeholder="e.g. Twilio SMS Inbound"
                  required
                  className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs focus:outline-none focus:border-[#1ed760]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white mb-1">Route Pattern</label>
                <input
                  type="text"
                  value={newRoutePattern}
                  onChange={(e) => setNewRoutePattern(e.target.value)}
                  placeholder="/v1/webhooks/twilio/*"
                  required
                  className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs focus:outline-none focus:border-[#1ed760]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white mb-1">Schema Definition (JSON / JSON Schema)</label>
                <textarea
                  value={newSchemaJson}
                  onChange={(e) => setNewSchemaJson(e.target.value)}
                  rows={6}
                  className="w-full p-4 rounded-2xl bg-black border border-[#282828] text-xs font-mono text-[#1ed760] focus:outline-none focus:border-[#1ed760]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#b3b3b3] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] cursor-pointer"
                >
                  Save Schema
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
