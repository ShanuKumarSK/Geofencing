import { useState, useEffect } from "react";
import MapView from "./components/MapView";
import CircleForm from "./components/CircleForm";
import PolygonForm from "./components/PolygonForm";
import LinearForm from "./components/LinearForm";

import {
  isInsideCircle,
  isInsidePolygon,
  createPolygonBuffer,
  createLineBuffer
} from "./utils/geofenceUtils";

import useMockLabourTracking from "./utils/useMockLabourTracking";

export default function App() {

  const [mode, setMode] = useState("circle");

  const [circleBoundary, setCircleBoundary] = useState(null);

  const [polygonBoundary, setPolygonBoundary] = useState([]);
  const [polygonBuffer, setPolygonBuffer] = useState(null);

  const [lineBoundary, setLineBoundary] = useState([]);
  const [lineBuffer, setLineBuffer] = useState(null);

  const [insideTime, setInsideTime] = useState(0);
  const [outsideTime, setOutsideTime] = useState(0);

  const [labourLocation, setLabourLocation] = useState(null);

  useMockLabourTracking(setLabourLocation);

  const handlePolygonSubmit = data => {

    console.log("Polygon Data:", data);

    setPolygonBoundary(data.points);

    const buffer = createPolygonBuffer(
      data.points,
      data.buffer
    );

    setPolygonBuffer(buffer);
  };

  const handleLineSubmit = data => {

    setLineBoundary(data.points);

    const buffer = createLineBuffer(
      data.points,
      data.buffer
    );

    setLineBuffer(buffer);
  };

  useEffect(() => {

    if (!labourLocation) return;

    let inside = false;

    if (circleBoundary) {

      inside = isInsideCircle(
        labourLocation,
        circleBoundary,
        circleBoundary.radius
      );

    }

    if (polygonBoundary.length > 0) {

      inside = isInsidePolygon(
        labourLocation,
        // polygonBoundary,
        polygonBuffer
      );

    }

    if (!inside && lineBuffer) {

      inside = isInsidePolygon(
        labourLocation,
        lineBuffer
      );

    }

    if (inside) {

      setInsideTime(prev => prev + 5);

    } else {

      setOutsideTime(prev => prev + 5);

    }

  }, [labourLocation]);

  function formatTime(sec) {

    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;

    return `${h}h ${m}m ${s}s`;
  }

  return (

    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col w-full">

      {/* HEADER */}

      <header className="h-16 flex items-center justify-between px-8 border-b border-white/10 bg-[#0f172a]/70 backdrop-blur-lg">

        <h1 className="text-2xl font-semibold tracking-wide text-blue-400">
          Worker GeoFence Monitoring
        </h1>

        <div className="text-sm text-gray-400">
          Live Worker Tracking System
        </div>

      </header>

      <div className="flex flex-1 overflow-hidden">

        {/* SIDEBAR */}

        <aside className="w-[360px] p-6 space-y-6 bg-[#020617]/40 backdrop-blur-xl border-r border-white/10">

          {/* MODE SWITCH */}

          <div className="bg-[#0f172a] p-5 rounded-2xl border border-white/10 shadow-xl">

            <h3 className="text-lg font-semibold mb-4 text-gray-300">
              Boundary Mode
            </h3>

            <div className="flex gap-3">

              <button
                onClick={() => setMode("circle")}
                className={`flex-1 py-2 rounded-xl font-medium transition ${mode === "circle"
                    ? "bg-blue-500 shadow-lg shadow-blue-500/30"
                    : "bg-gray-700 hover:bg-gray-600"
                  }`}
              >
                Point
              </button>

              <button
                onClick={() => setMode("polygon")}
                className={`flex-1 py-2 rounded-xl font-medium transition ${mode === "polygon"
                    ? "bg-green-500 shadow-lg shadow-green-500/30"
                    : "bg-gray-700 hover:bg-gray-600"
                  }`}
              >
                Polygon
              </button>

              <button
                onClick={() => setMode("linear")}
                className={`flex-1 py-2 rounded-xl font-medium transition ${mode === "linear"
                    ? "bg-purple-500 shadow-lg shadow-purple-500/30"
                    : "bg-gray-700 hover:bg-gray-600"
                  }`}
              >
                Linear
              </button>

            </div>

          </div>

          {/* FORMS */}

          <div className="bg-[#0f172a] p-5 rounded-2xl border border-white/10 shadow-xl">

            {mode === "circle" &&
              <CircleForm onSubmit={setCircleBoundary} />
            }

            {mode === "polygon" &&
              <PolygonForm onSubmit={handlePolygonSubmit} />
            }

            {mode === "linear" &&
              <LinearForm onSubmit={handleLineSubmit} />
            }

          </div>

          {/* STATS */}

          <div className="bg-[#0f172a] p-5 rounded-2xl border border-white/10 shadow-xl">

            <h3 className="text-lg font-semibold mb-4 text-gray-300">
              Worker Tracking
            </h3>

            <div className="space-y-3">

              <div className="flex justify-between items-center bg-[#020617] px-4 py-3 rounded-lg">

                <span className="text-gray-400">
                  Inside Time
                </span>

                <span className="text-green-400 font-semibold">
                  {formatTime(insideTime)}
                </span>

              </div>

              <div className="flex justify-between items-center bg-[#020617] px-4 py-3 rounded-lg">

                <span className="text-gray-400">
                  Outside Time
                </span>

                <span className="text-red-400 font-semibold">
                  {formatTime(outsideTime)}
                </span>

              </div>

            </div>

          </div>

        </aside>

        {/* MAP */}

        <main className="flex-1 p-6 bg-gradient-to-br from-[#020617] to-[#0f172a]">

          <div className="h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl width-full">

            <MapView
              circleBoundary={circleBoundary}
              polygonBoundary={polygonBoundary}
              polygonBuffer={polygonBuffer}
              lineBoundary={lineBoundary}
              lineBuffer={lineBuffer}
              labourLocation={labourLocation}
            />

          </div>

        </main>

      </div>

    </div>

  );
}