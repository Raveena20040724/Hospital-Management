import React, { createContext, useContext, useState } from 'react';
import { Shipment } from '../types';
import { MOCK_SHIPMENTS } from '../data/mockData';

interface TrackingContextType {
  shipments: Record<string, Shipment>;
  activeShipment: Shipment | null;
  searchShipment: (trackingNumber: string) => Shipment | null;
  setActiveShipment: (shipment: Shipment | null) => void;
  availableSampleIds: string[];
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined);

export const TrackingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shipments] = useState<Record<string, Shipment>>(MOCK_SHIPMENTS);
  const [activeShipment, setActiveShipment] = useState<Shipment | null>(MOCK_SHIPMENTS['SR-884920']);

  const searchShipment = (trackingNumber: string): Shipment | null => {
    const cleanId = trackingNumber.trim().toUpperCase();
    const found = shipments[cleanId];
    if (found) {
      setActiveShipment(found);
      return found;
    }
    return null;
  };

  const availableSampleIds = Object.keys(shipments);

  return (
    <TrackingContext.Provider value={{
      shipments,
      activeShipment,
      searchShipment,
      setActiveShipment,
      availableSampleIds
    }}>
      {children}
    </TrackingContext.Provider>
  );
};

export const useTracking = (): TrackingContextType => {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error('useTracking must be used within a TrackingProvider');
  }
  return context;
};
