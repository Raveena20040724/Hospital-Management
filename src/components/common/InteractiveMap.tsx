import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Warehouse } from '../../types';
import { WAREHOUSES } from '../../data/mockData';
import { MapPin, Phone, Building2 } from 'lucide-react';

interface InteractiveMapProps {
  warehouses?: Warehouse[];
  selectedId?: string;
  onSelectWarehouse?: (wh: Warehouse) => void;
  height?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  warehouses = WAREHOUSES,
  onSelectWarehouse,
  height = 'h-[450px]'
}) => {
  // Center of USA map
  const defaultCenter: [number, number] = [38.5000, -96.0000];

  const customMarkerIcon = useMemo(() => {
    return new L.Icon({
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -32]
    });
  }, []);

  return (
    <div className={`w-full ${height} rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-navy-700 relative`}>
      <MapContainer
        center={defaultCenter}
        zoom={4}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {warehouses.map((wh) => (
          <Marker
            key={wh.id}
            position={[wh.lat, wh.lng]}
            icon={customMarkerIcon}
            eventHandlers={{
              click: () => {
                if (onSelectWarehouse) onSelectWarehouse(wh);
              }
            }}
          >
            <Popup>
              <div className="p-1 space-y-2 max-w-xs">
                <div className="flex items-center space-x-2 text-brand-orange font-bold text-xs">
                  <Building2 className="w-4 h-4" />
                  <span>{wh.state} Hub</span>
                </div>
                <h5 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {wh.name}
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{wh.location}</span>
                </p>
                <div className="text-[11px] bg-slate-100 dark:bg-navy-950 p-2 rounded-lg space-y-1">
                  <div className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span>Total Capacity:</span>
                    <span className="font-bold">{wh.totalCapacitySqFt}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Available:</span>
                    <span className="font-bold">{wh.availableStorageSqFt}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-[11px] text-slate-500 pt-1">
                  <Phone className="w-3 h-3 text-brand-orange" />
                  <span>+1 (800) 555-SWIFT (Ext {wh.id.length * 10})</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Floating Info Overlay */}
      <div className="absolute bottom-4 left-4 z-[400] bg-white/90 dark:bg-navy-900/90 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-slate-200 dark:border-navy-700 hidden sm:flex items-center space-x-3 text-xs">
        <div className="w-3 h-3 rounded-full bg-brand-orange animate-ping" />
        <span className="font-bold text-slate-900 dark:text-white">
          25+ Active Distribution Centers & Warehouses
        </span>
      </div>
    </div>
  );
};
