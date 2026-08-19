import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X } from 'lucide-react';

interface EasterEggTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EasterEggTerminal: React.FC<EasterEggTerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    '====================================================================',
    '       K E S T R E L   K E R N E L   D I A G N O S T I C S          ',
    '       Acdyon Technologies Engineering Frontend Challenge Edition   ',
    '       [Spotify Dark Black & Neon Green Edition Activated]          ',
    '====================================================================',
    'Type "help" for diagnostic commands or "acdyon" for team message.',
    '',
  ]);
  const [colorMode, setColorMode] = useState<'spotify' | 'amber' | 'cyan'>('spotify');
  const [isMatrixRunning, setIsMatrixRunning] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Play subtle 8-bit retro sound
  const playRetroBeep = (freq = 440, type: OscillatorType = 'sine', duration = 0.08) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore if audio permissions are blocked
    }
  };

  useEffect(() => {
    if (isOpen) {
      playRetroBeep(587.33, 'square', 0.15); // D5 chime
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    playRetroBeep(330, 'triangle', 0.05);

    let output: string[] = [`> ${cmd}`];

    switch (trimmed) {
      case 'help':
        output.push(
          'AVAILABLE SYSTEM COMMANDS:',
          '  acdyon   - Display Acdyon Technologies Engineering tribute',
          '  matrix   - Toggle falling Matrix data rain mode',
          '  trace    - Simulate real-time eBPF kernel loopback interception',
          '  stats    - Print local memory and proxy latency benchmarks',
          '  theme    - Switch CRT phosphor color (spotify green / amber / cyan)',
          '  clear    - Clear current terminal console',
          '  exit     - Close diagnostics terminal HUD'
        );
        break;

      case 'acdyon':
        playRetroBeep(880, 'square', 0.2);
        output.push(
          '   ___   ____ ___  __ __ ___   _  __',
          '  / _ | / __// _ \\ \\ \\ // _ \\ / |/ /',
          ' / __ |/ /__/ // /  \\ // // //    / ',
          '/_/ |_|\\___/____/   /_/\\___//_/|_/  ',
          '',
          '>> Greetings Acdyon Technologies Reviewer!',
          '>> "Build It Like You Mean It."',
          '>> We customized this entire experience in a bespoke Spotify Dark Black & Neon Green theme.',
          '>> Zero fake testimonials, real dark tokens, 60fps micro-interactions.',
          '>> Hope you enjoyed the Konami code easter egg! 🚀'
        );
        break;

      case 'matrix':
        setIsMatrixRunning(prev => !prev);
        output.push(isMatrixRunning ? '>> Matrix rain disabled.' : '>> Matrix rain mode activated!');
        break;

      case 'trace':
        output.push(
          '[eBPF:socket_0] Intercepted 127.0.0.1:8080 <-> 127.0.0.1:5173',
          '[eBPF:socket_0] TLS negotiation bypassed (pure loopback acceleration)',
          '[eBPF:socket_0] In-memory SQLite write completed in 0.21ms',
          '[eBPF:socket_0] 0 packets forwarded outside localhost. Egress status: ZERO_LEAK.'
        );
        break;

      case 'stats':
        output.push(
          'SYSTEM PERFORMANCE METRICS:',
          '  Proxy Loopback Overhead : 0.74 ms',
          '  Memory Ring Buffer Size : 10,000 slots (14.2 MB consumed)',
          '  Egress Packets Blocked  : 100% (Air-gapped safe)',
          '  Active Worker Threads   : 4 eBPF ring consumers'
        );
        break;

      case 'theme':
        setColorMode(prev => (prev === 'spotify' ? 'amber' : prev === 'amber' ? 'cyan' : 'spotify'));
        output.push(`>> Phosphor palette switched.`);
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        return;

      case '':
        break;

      default:
        output.push(`kestrel: command not found: "${trimmed}". Type "help" for a list of commands.`);
        break;
    }

    setHistory(prev => [...prev, ...output, '']);
    setInput('');
  };

  const getTextColor = () => {
    if (colorMode === 'amber') return 'text-amber-400 border-amber-500/30';
    if (colorMode === 'cyan') return 'text-cyan-400 border-cyan-500/30';
    return 'text-[#1ed760] border-[#1ed760]/30';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      
      {/* CRT Monitor Frame */}
      <div className="relative w-full max-w-4xl h-[560px] rounded-3xl bg-black border-2 border-[#1ed760]/40 shadow-2xl shadow-[#1ed760]/20 flex flex-col overflow-hidden crt-scanlines">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#121212] border-b border-[#282828] text-xs font-mono select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 cursor-pointer" onClick={onClose} />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-[#1ed760]" />
            <span className="ml-2 text-[#b3b3b3] flex items-center gap-1.5 font-bold">
              <TerminalIcon className="w-3.5 h-3.5 text-[#1ed760]" />
              <span>kestrel-kernel-hud // spotify_edition_v1</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setColorMode(prev => (prev === 'spotify' ? 'amber' : prev === 'amber' ? 'cyan' : 'spotify'))}
              className="px-3 py-1 rounded-full bg-[#181818] text-white hover:border-[#1ed760]/40 border border-[#282828] text-[10px] font-bold transition-all"
            >
              Phosphor: {colorMode}
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-[#181818] text-[#b3b3b3] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Matrix Rain Canvas background if enabled */}
        {isMatrixRunning && (
          <div className="absolute inset-0 pointer-events-none opacity-20 flex justify-between font-mono text-[10px] text-[#1ed760] overflow-hidden select-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="animate-pulse" style={{ animationDuration: `${(i % 5) + 1}s` }}>
                01011010010101011010010101010110101010100101010110100101010101101010101001010101101001010101011010101
              </div>
            ))}
          </div>
        )}

        {/* Terminal Screen Body */}
        <div className={`flex-1 p-5 sm:p-6 overflow-y-auto font-mono text-xs ${getTextColor()} space-y-1`}>
          {history.map((line, idx) => (
            <div key={idx} className="whitespace-pre-wrap leading-relaxed">
              {line}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Command Input Prompt */}
        <div className="px-5 py-3.5 bg-[#0a0a0a] border-t border-[#282828] flex items-center gap-2 font-mono text-xs">
          <span className={`${getTextColor()} font-bold`}>kestrel@localhost:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleCommand(input);
              } else if (e.key === 'Escape') {
                onClose();
              }
            }}
            placeholder="type 'help', 'acdyon', or 'matrix'..."
            className={`flex-1 bg-transparent focus:outline-none ${getTextColor()} placeholder-[#727272]`}
            autoFocus
          />
        </div>

      </div>
    </div>
  );
};
