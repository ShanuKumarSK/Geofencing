import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useState } from "react";
import "leaflet/dist/leaflet.css";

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