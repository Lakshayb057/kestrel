import React from 'react';
import { useTelemetry } from '../../../context/TelemetryContext';
import { Bell, Zap } from 'lucide-react';

export const AlertsView: React.FC = () => {
  const { alerts, toggleAlert, dispatchSimulatedWebhook, addToast } = useTelemetry();

  const handleTestTrigger = () => {
    dispatchSimulatedWebhook('github');
    addToast({ title: 'Alert Pipeline Triggered', description: 'Testing webhook anomaly evaluator.', type: 'info' });
  };

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Bell className="w-6 h-6 text-[#1ed760]" />
            <span>Anomaly & Latency Alerts</span>
          </h2>
          <p className="text-xs text-[#b3b3b3] mt-1">
            Real-time threshold evaluation on local proxy traffic and schema drift detections.
          </p>
        </div>

        <button
          onClick={handleTestTrigger}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 transition-all cursor-pointer"
        >
          <Zap className="w-4 h-4" />
          <span>Fire Synthetic Test Incident</span>
        </button>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-6 rounded-3xl border transition-all flex flex-col justify-between shadow-xl ${
              alert.status === 'triggered'
                ? 'bg-[#181818] border-amber-500/50 shadow-amber-500/10'
                : 'bg-[#121212] border-[#282828] hover:border-[#1ed760]/40'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                  alert.status === 'triggered'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-[#1ed760]/15 text-[#1ed760] border border-[#1ed760]/30'
                }`}>
                  {alert.status}
                </span>

                <span className="text-xs font-mono text-[#727272]">
                  Threshold: {alert.threshold}
                </span>
              </div>

              <h3 className="font-bold text-white text-base mb-2">
                {alert.name}
              </h3>

              {alert.lastTriggered && (
                <div className="text-xs text-[#b3b3b3] font-mono mt-3 p-3 rounded-2xl bg-black border border-[#282828]">
                  <div className="text-[10px] text-[#727272] uppercase font-bold mb-0.5">Last Anomaly Detected</div>
                  <div className="text-amber-400">{alert.lastTriggered}</div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#282828] flex items-center justify-between">
              <span className="text-xs font-mono text-[#727272]">
                Triggers: <strong className="text-white">{alert.triggerCount}</strong>
              </span>

              <button
                onClick={() => toggleAlert(alert.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  alert.status === 'muted'
                    ? 'bg-[#1ed760]/15 text-[#1ed760] hover:bg-[#1ed760]/25'
                    : 'bg-[#181818] text-[#b3b3b3] hover:text-white border border-[#282828]'
                }`}
              >
                {alert.status === 'muted' ? 'Unmute' : 'Mute Rule'}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
