"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Next.js / Leaflet
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

// Custom icon for cameras
const CameraIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  className: "hue-rotate-180" // Make it a different color (blue-ish)
});

// Custom icon for alerts
const AlertIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  className: "hue-rotate-[140deg] invert" // Make it red/alert colored
});

const mapMarkers = [
  { id: 1, pos: [11.1271, 76.6534] as [number, number], title: "CAM-01: Buffer North", type: "camera" },
  { id: 2, pos: [11.1342, 76.6612] as [number, number], title: "CAM-02: Elephant Corridor", type: "camera" },
  { id: 3, pos: [11.1189, 76.6455] as [number, number], title: "CAM-03: Watering Hole", type: "camera" },
  { id: 4, pos: [11.1405, 76.6588] as [number, number], title: "ALERT: Fence Breach", type: "alert" },
  { id: 5, pos: [11.1200, 76.6700] as [number, number], title: "Ranger Unit R1", type: "ranger" },
];

export default function InteractiveMap() {
  useEffect(() => {
    // Apply the default icon globally for any markers that don't specify one
    L.Marker.prototype.options.icon = DefaultIcon;
  }, []);

  return (
    <div className="h-full w-full z-0 relative">
      <MapContainer 
        center={[11.1271, 76.6534]} // Coordinates somewhere in Western Ghats/Nilgiris
        zoom={13} 
        scrollWheelZoom={false}
        className="h-full w-full rounded-b-xl z-0"
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {mapMarkers.map((marker) => (
          <Marker 
            key={marker.id} 
            position={marker.pos}
            icon={marker.type === 'camera' ? CameraIcon : marker.type === 'alert' ? AlertIcon : DefaultIcon}
          >
            <Popup>
              <div className="text-xs font-semibold">{marker.title}</div>
              <div className="text-[10px] text-slate-500 capitalize">{marker.type}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
