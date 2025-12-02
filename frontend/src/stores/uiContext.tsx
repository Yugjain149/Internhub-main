import React, { createContext, useContext, useState } from 'react';

type UIState = {
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
};

const UIContext = createContext<UIState | undefined>(undefined);

export const UIProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return <UIContext.Provider value={{ sidebarOpen, setSidebarOpen }}>{children}</UIContext.Provider>;
};

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}

export default UIContext;
