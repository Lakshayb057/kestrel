import { useState, useEffect } from 'react';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function useKonami(onSuccess: () => void) {
  const [keys, setKeys] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Direct shortcut alternative: `~` or `Backquote`
      if (e.key === '`' || e.key === '~') {
        onSuccess();
        return;
      }

      setKeys((prev) => {
        const next = [...prev, e.key].slice(-KONAMI_CODE.length);
        const match = KONAMI_CODE.every((val, idx) => val.toLowerCase() === next[idx]?.toLowerCase());
        if (match) {
          onSuccess();
          return [];
        }
        return next;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSuccess]);

  return { keys };
}
