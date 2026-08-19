import React from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useTelemetry();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let Icon = CheckCircle2;
        let iconColor = 'text-[#1ed760]';
        let borderColor = 'border-[#1ed760]/30';

        if (toast.type === 'warning') {
          Icon = AlertTriangle;
          iconColor = 'text-amber-400';
          borderColor = 'border-amber-500/30';
        } else if (toast.type === 'error') {
          Icon = XCircle;
          iconColor = 'text-rose-400';
          borderColor = 'border-rose-500/30';
        } else if (toast.type === 'info') {
          Icon = Info;
          iconColor = 'text-cyan-400';
          borderColor = 'border-cyan-500/30';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl bg-[#121212] border ${borderColor} shadow-2xl shadow-black/80 flex items-start gap-3 backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-200`}
          >
            <Icon className={`w-5 h-5 ${iconColor} shrink-0 mt-0.5`} />
            <div className="flex-1 overflow-hidden">
              <div className="text-xs font-bold text-white font-sans">{toast.title}</div>
              {toast.description && (
                <div className="text-[11px] text-[#b3b3b3] mt-0.5 leading-relaxed font-sans truncate">
                  {toast.description}
                </div>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-[#727272] hover:text-white rounded-full hover:bg-[#282828] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
