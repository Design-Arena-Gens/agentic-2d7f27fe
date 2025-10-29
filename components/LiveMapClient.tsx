import "leaflet/dist/leaflet.css";

import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip, Marker } from "react-leaflet";
import L from "leaflet";
import type { LatLngExpression } from "leaflet";

const highlightIcon = L.icon({
  iconUrl:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="46" height="46">
        <g opacity="0.86">
          <circle cx="23" cy="23" r="20" fill="#38bdf8" fill-opacity="0.18"/>
          <circle cx="23" cy="23" r="12" fill="#38bdf8" fill-opacity="0.32"/>
          <circle cx="23" cy="23" r="6" fill="#38bdf8"/>
        </g>
      </svg>`
    ),
  iconSize: [46, 46],
  iconAnchor: [23, 23],
  tooltipAnchor: [0, -10]
});

interface LiveMapClientProps {
  center: LatLngExpression;
  currentPosition: LatLngExpression;
  trail: LatLngExpression[];
}

export default function LiveMapClient({
  center,
  currentPosition,
  trail
}: LiveMapClientProps) {
  const hasTrail = trail.length > 0;

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom
      zoomControl={false}
      className="h-full w-full"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">Carto</a> & contributors'
      />
      {hasTrail && (
        <>
          <Polyline positions={trail} color="#38bdf8" weight={6} opacity={0.6} />
          <CircleMarker center={trail[0]} radius={8} color="#f472b6" />
          <CircleMarker center={trail[trail.length - 1]} radius={8} color="#38bdf8" />
        </>
      )}
      <CircleMarker
        center={currentPosition}
        radius={16}
        pathOptions={{ color: "#38bdf8", opacity: 0.3, weight: 2 }}
      />
      <CircleMarker center={currentPosition} radius={7} pathOptions={{ color: "#38bdf8" }}>
        <Tooltip direction="top" offset={[0, -12]} opacity={1} className="bg-transparent">
          <span className="rounded-full bg-slate-900/90 px-2 py-1 text-xs font-medium text-sky-200">
            Live Position
          </span>
        </Tooltip>
      </CircleMarker>
      <Marker position={currentPosition} icon={highlightIcon} />
    </MapContainer>
  );
}
