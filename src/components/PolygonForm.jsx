import { useState } from "react";

export default function PolygonForm({ onSubmit, onRemove, isDrawn = false }) {

  const [points, setPoints] = useState([
    { lat: "28.630186", lng: "77.217968" },
    { lat: "28.629445", lng: "77.217339" },
    { lat: "28.629074", lng: "77.219140" },
    { lat: "28.629751", lng: "77.219291" },
    { lat: "28.630186", lng: "77.217968" }
  ]);

  const [buffer, setBuffer] = useState("");

  const handleChange = (index, field, value) => {

    const updated = [...points];
    updated[index][field] = value;
    setPoints(updated);
  };

  const addPoint = () => {
    setPoints([...points, { lat: "", lng: "" }]);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const coords = points.map(p => [
      Number(p.lat),
      Number(p.lng)
    ]);

    onSubmit({
      points: coords,
      buffer: Number(buffer)
    });
  };

  const handleRemove = () => {
    onRemove();
  };

  return (

    <div className="space-y-4">

      <h3 className="text-lg font-semibold text-gray-300">
        Polygon Boundary
      </h3>

      {!isDrawn ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3 max-h-52 overflow-y-auto pr-2">

            {points.map((p, i) => (

              <div key={i} className="grid grid-cols-2 gap-2">

                <input
                  className="bg-[#020617] border border-white/10 p-2 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Latitude"
                  value={p.lat}
                  onChange={e =>
                    handleChange(i, "lat", e.target.value)
                  }
                />

                <input
                  className="bg-[#020617] border border-white/10 p-2 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Longitude"
                  value={p.lng}
                  onChange={e =>
                    handleChange(i, "lng", e.target.value)
                  }
                />

              </div>

            ))}

          </div>

          <button
            type="button"
            onClick={addPoint}
            className="w-full py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
          >
            + Add Point
          </button>

          <input
            className="w-full bg-[#020617] border border-white/10 p-3 rounded-lg focus:ring-2 focus:ring-green-500"
            placeholder="Buffer meters"
            value={buffer}
            onChange={e => setBuffer(e.target.value)}
          />

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30 font-semibold"
          >
            Draw Polygon
          </button>
        </form>
      ) : (
        <>
          <div className="text-green-400 text-sm font-semibold bg-green-500/10 p-3 rounded-lg text-center">
            ✓ Polygon Boundary Drawn
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="w-full py-2 rounded-xl bg-red-500 hover:bg-red-600 transition shadow-lg shadow-red-500/30 font-semibold cursor-pointer"
          >
            Remove Polygon
          </button>
        </>
      )}

    </div>

  );
}