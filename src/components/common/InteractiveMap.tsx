import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { HOSPITAL_BRANCHES } from '../../data/mockData';
import 'leaflet/dist/leaflet.css';

// Fix default leaflet marker icon URL issue in React
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface InteractiveMapProps {
  height?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ height = 'h-[400px]' }) => {
  const centerLat = 40.7128;
  const centerLng = -73.97;

  return (
    <div className={`w-full ${height} rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 z-10 relative`}>
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={11}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {HOSPITAL_BRANCHES.map((b) => (
          <Marker key={b.id} position={[b.lat, b.lng]} icon={customIcon}>
            <Popup>
              <div className="p-1 space-y-1 text-xs text-slate-900 font-sans">
                <div className="font-extrabold text-sm text-blue-600">{b.name}</div>
                <div>{b.address}</div>
                <div className="font-bold text-emerald-600">Emergency: {b.emergencyHotline}</div>
                <div>Beds: {b.bedsCount} (ICU: {b.icuBedsCount})</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
