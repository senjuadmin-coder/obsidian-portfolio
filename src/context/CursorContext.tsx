import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type CursorMode = 'default' | 'view' | 'drag' | 'exec' | 'link' | 'copy';

interface CursorState {
  mode: CursorMode;
  label: string;
}

interface CursorContextValue {
  cursor: CursorState;
  setCursor: (mode: CursorMode, label?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  cursor: { mode: 'default', label: '' },
  setCursor: () => {},
  resetCursor: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursor, setCursorState] = useState<CursorState>({ mode: 'default', label: '' });

  const setCursor = useCallback((mode: CursorMode, label?: string) => {
    const defaultLabels: Record<CursorMode, string> = {
      default: '',
      view: 'VIEW',
      drag: 'DRAG',
      exec: 'EXEC',
      link: 'OPEN',
      copy: 'COPY',
    };
    setCursorState({
      mode,
      label: label ?? defaultLabels[mode],
    });
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState({ mode: 'default', label: '' });
  }, []);

  return (
    <CursorContext.Provider value={{ cursor, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
