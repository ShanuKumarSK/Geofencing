import { useState } from "react";

export default function LinearForm({ onSubmit, onRemove, isDrawn = false }) {

  const [points, setPoints] = useState([
    { lat: "28.630191", lng: "77.221167" },
    { lat: "28.629875", lng: "77.219530" },
    { lat: "28.630346", lng: "77.217894" },
    { lat: "28.626979", lng: "77.215358" },
    

  ]);

  const [buffer, setBuffer] = useState("");

  const handleChange = (i, field, value) => {

    const updated = [...points];
    updated[i][field] = value;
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
        Linear Path
      </h3>

      {!isDrawn ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3 max-h-52 overflow-y-auto pr-2">

            {points.map((p, i) => (

              <div key={i} className="grid grid-cols-2 gap-2">

                <input
                  className="bg-[#020617] border border-white/10 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="Latitude"
                  value={p.lat}
                  onChange={e =>
                    handleChange(i, "lat", e.target.value)
                  }
                />

                <input
                  className="bg-[#020617] border border-white/10 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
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
            className="w-full bg-[#020617] border border-white/10 p-3 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="Buffer meters"
            value={buffer}
            onChange={e => setBuffer(e.target.value)}
          />

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-purple-500 hover:bg-purple-600 shadow-lg shadow-purple-500/30 font-semibold"
          >
            Draw Path
          </button>
        </form>
      ) : (
        <>
          <div className="text-purple-400 text-sm font-semibold bg-purple-500/10 p-3 rounded-lg text-center">
            ✓ Linear Path Drawn
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="w-full py-2 rounded-xl bg-red-500 hover:bg-red-600 transition shadow-lg shadow-red-500/30 font-semibold cursor-pointer"
          >
            Remove Path
          </button>
        </>
      )}

    </div>

  );
}