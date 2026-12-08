'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Globe } from 'lucide-react';

export function PersonalInterests({ children }: { children: ReactNode }) {
  const [showTravel, setShowTravel] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showTravel && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [showTravel]);

  return (
    <div className="sidebar-panel">
      <span className="sidebar-panel-label">Beyond Research</span>
      <p className="sidebar-personal-copy">
        Photography, swimming, guitar, Rubik’s cubes, reading, and{' '}
        <button
          className="travel-toggle"
          type="button"
          aria-expanded={showTravel}
          aria-controls="travel-panel"
          onClick={() => setShowTravel((open) => !open)}
        >
          travel
          <Globe size={12} aria-hidden="true" />
        </button>
        .
      </p>
      <div id="travel-panel" ref={panelRef} hidden={!showTravel}>
        {children}
      </div>
    </div>
  );
}
