import { useState, useRef, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Circle,
  Polygon,
  Polyline,
  Marker,
  Popup
} from "react-leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import { MapPin } from "lucide-react";
// import { FaMapMarkerAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Clock, ArrowDownLeft, ArrowUpRight, X } from "lucide-react";

function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}h ${m}m ${s}s`;
}

function createWorkerIcon(color) {
  const markerHtml = renderToStaticMarkup(
    <FaLocationDot color={color} size={36} />
  );

  return L.divIcon({
    html: markerHtml,
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });
}

export default function MapView({
  circleBoundary,
  polygonBoundary,
  polygonBuffer,
  lineBoundary,
  lineBuffer,
  workersData = []
}) {
  const [hoveredWorkerId, setHoveredWorkerId] = useState(null);
  const markerRefs = useRef({});
  const popupRefs = useRef({});

  // const map = useMap();

  // const handleClose = () => {
  //   map.closePopup();
  // };

  const handleMarkerHover = (workerId) => {
    setHoveredWorkerId(workerId);
    // Open popup on hover
    if (markerRefs.current[workerId]) {
      markerRefs.current[workerId].openPopup();
    }
  };

  const handleMarkerLeave = () => {
    setHoveredWorkerId(null);
    // Close all popups
    Object.keys(markerRefs.current).forEach(id => {
      if (markerRefs.current[id]) {
        markerRefs.current[id].closePopup();
      }
    });
  };

  const handleMarkerClick = (workerId) => {
    setHoveredWorkerId(workerId);
    if (markerRefs.current[workerId]) {
      markerRefs.current[workerId].openPopup();
    }
  };

  return (
    <MapContainer
      center={[28.629646, 77.218505]}
      zoom={16}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {circleBoundary && (
        <Circle
          center={[circleBoundary.lat, circleBoundary.lng]}
          radius={circleBoundary.radius}
          pathOptions={{ color: "green" }}
        />
      )}

      {polygonBuffer && (
        <Polygon
          positions={polygonBuffer}
          pathOptions={{ color: "yellow", fillOpacity: 0.3 }}
        />
      )}

      {polygonBoundary.length > 0 && (
        <Polygon
          positions={polygonBoundary}
          pathOptions={{ color: "green", fillOpacity: 0.4 }}
        />
      )}

      {lineBuffer && (
        <Polygon
          positions={lineBuffer}
          pathOptions={{ color: "orange", fillOpacity: 0.4 }}
        />
      )}

      {lineBoundary.length > 0 && (
        <Polyline
          positions={lineBoundary}
          pathOptions={{ color: "blue" }}
        />
      )}

      {/* Multiple Worker Markers */}
      {workersData.map(worker => (
        worker.location && (
          <Marker
            key={worker.id}
            position={[worker.location.lat, worker.location.lng]}
            icon={createWorkerIcon(worker.color)}
            ref={el => {
              if (el) markerRefs.current[worker.id] = el;
            }}
            eventHandlers={{
              mouseover: () => handleMarkerHover(worker.id),
              mouseout: handleMarkerLeave,
              click: () => handleMarkerClick(worker.id)
            }}
          >
            <Popup
              closeButton={false}
              autoClose={false}
              className="worker-popup"
            >
              <div className="w-72 rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white shadow-2xl border border-gray-700 relative overflow-hidden">

                {/* Glow Effect */}
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-500/20 blur-3xl rounded-full"></div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-500/20 blur-3xl rounded-full"></div>

                {/* Close */}
                {/* <button className="absolute top-3 right-3 text-gray-400 hover:text-white transition">
                  <X size={18} />
                </button> */}

                {/* Header */}
                <div className="px-5 pt-5 pb-3 border-b border-gray-700 flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full shadow-md"
                    style={{ backgroundColor: worker.color }}
                  ></div>

                  <h3 className="font-semibold text-lg tracking-wide">
                    {worker.name}
                  </h3>
                </div>

                {/* Main Content */}
                <div className="p-5 space-y-4">

                  {/* Single Combined Row */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 space-y-3">

                    {/* Inside */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-green-400">
                        <ArrowDownLeft size={16} />
                        <span className="text-sm font-medium">Inside</span>
                      </div>

                      <span className="text-green-300 font-bold text-sm tracking-wider">
                        {formatTime(worker.insideTime)}
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-white/10"></div>

                    {/* Outside */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-red-400">
                        <ArrowUpRight size={16} />
                        <span className="text-sm font-medium">Outside</span>
                      </div>

                      <span className="text-red-300 font-bold text-sm tracking-wider">
                        {formatTime(worker.outsideTime)}
                      </span>
                    </div>

                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>Updated</span>
                    </div>

                    <span className="text-gray-300 font-medium">
                      {new Date().toLocaleTimeString()}
                    </span>
                  </div>

                </div>
              </div>
            </Popup>
          </Marker>
        )
      ))}

    </MapContainer>
  );
}
