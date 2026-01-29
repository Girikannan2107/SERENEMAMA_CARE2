import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CareMode } from '@/types/health';

interface CareContextType {
  mode: CareMode;
  setMode: (mode: CareMode) => void;
  pregnancyWeek: number;
  postpartumWeek: number;
  dueDate: Date;
  deliveryDate: Date | null;
  patientName: string;
}

const CareContext = createContext<CareContextType | undefined>(undefined);

export function CareProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<CareMode>('pregnancy');
  const [pregnancyWeek] = useState(28);
  const [postpartumWeek] = useState(4);
  
  // Demo dates
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 84); // 12 weeks from now
  
  const deliveryDate = mode === 'postpartum' ? new Date(Date.now() - 28 * 24 * 60 * 60 * 1000) : null;

  return (
    <CareContext.Provider value={{
      mode,
      setMode,
      pregnancyWeek,
      postpartumWeek,
      dueDate,
      deliveryDate,
      patientName: 'Sarah Mitchell',
    }}>
      {children}
    </CareContext.Provider>
  );
}

export function useCare() {
  const context = useContext(CareContext);
  if (context === undefined) {
    throw new Error('useCare must be used within a CareProvider');
  }
  return context;
}
