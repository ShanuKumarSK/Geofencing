import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { MapPin } from "lucide-react";
import { useState } from "react";
import "leaflet/dist/leaflet.css";

// const markerHtml = renderToStaticMarkup(
//   <MapPin color="#22c55e" size={36} />
// );

// const customIcon = L.divIcon({
//   html: markerHtml,
//   className: "",
//   iconSize: [36, 36],
//   iconAnchor: [18, 36],
// });

function LocationSelector({ onSelect }) {
  const [position, setPosition] = useState(null);




  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;

      setPosition([lat, lng]);
      onSelect({ lat, lng });
    },
  });

  return position ? <Marker position={position} /> : null;
}

export default function LocationPickerModal({ onClose, setLabourLocation }) {
  const [selected, setSelected] = useState(null);

  const handleConfirm = () => {
    if (!selected) return;

    setLabourLocation(selected);
    onClose();
  };

  return (
    <div className="modal">

      <div className="modal-content">

        <h3>Select Labour Location</h3>

        <MapContainer
          center={[28.6139, 77.209]}
          zoom={13}
          style={{ height: "400px" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <LocationSelector onSelect={setSelected} />

        </MapContainer>

        <button onClick={handleConfirm}>
          Confirm Location
        </button>

        <button onClick={onClose}>
          Cancel
        </button>

      </div>

    </div>
  );
}