// import { useState } from "react";

// export default function CircleForm({ onSubmit }) {
//   const [lat, setLat] = useState("28.629646");
//   const [lng, setLng] = useState("77.218505");
//   const [radius, setRadius] = useState("100");

//   const handleSubmit = e => {
//     e.preventDefault();

//     onSubmit({
//       lat: Number(lat),
//       lng: Number(lng),
//       radius: Number(radius),
//     });
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input placeholder="Latitude" value={lat} onChange={e => setLat(e.target.value)} />
//       <input placeholder="Longitude" value={lng} onChange={e => setLng(e.target.value)} />
//       <input placeholder="Radius (meters)" value={radius} onChange={e => setRadius(e.target.value)} />

//       <button type="submit">Draw Circle</button>
//     </form>
//   );
// }


import { useState } from "react";

export default function CircleForm({ onSubmit }) {

  const [lat, setLat] = useState("28.629646");
  const [lng, setLng] = useState("77.218505");
  const [radius, setRadius] = useState("100");

  const handleSubmit = e => {
    e.preventDefault();

    onSubmit({
      lat: Number(lat),
      lng: Number(lng),
      radius: Number(radius)
    });
  };

  return (

    <form onSubmit={handleSubmit} className="space-y-4">

      <h3 className="text-lg font-semibold text-gray-300">
        Circle Boundary
      </h3>

      <div className="grid grid-cols-1 gap-3">

        <input
          className="bg-[#020617] border border-white/10 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Latitude"
          value={lat}
          onChange={e => setLat(e.target.value)}
        />

        <input
          className="bg-[#020617] border border-white/10 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Longitude"
          value={lng}
          onChange={e => setLng(e.target.value)}
        />

        <input
          className="bg-[#020617] border border-white/10 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Radius (meters)"
          value={radius}
          onChange={e => setRadius(e.target.value)}
        />

      </div>

      <button
        className="w-full py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition shadow-lg shadow-blue-500/30"
      >
        Draw Circle
      </button>

    </form>

  );
}