import React, { createContext, useContext, useState, ReactNode } from "react";

type LocationContextType = {
  ghostMode: boolean;
  toggleGhostMode: () => void;
};

const LocationContext = createContext<LocationContextType | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [ghostMode, setGhostMode] = useState(false);

  const toggleGhostMode = () => setGhostMode(prev => !prev);

  return (
    <LocationContext.Provider value={{ ghostMode, toggleGhostMode }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocationContext must be used inside LocationProvider");
  return ctx;
}
