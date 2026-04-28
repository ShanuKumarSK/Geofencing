import { useState, useEffect, useRef } from "react";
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

import useMockMultipleWorkersTracking from "./utils/useMockMultipleWorkersTracking";
import { workers } from "./utils/mockMultipleWorkers";

export default function App() {

  const [mode, setMode] = useState("circle");

  const [circleBoundary, setCircleBoundary] = useState(null);

  const [polygonBoundary, setPolygonBoundary] = useState([]);
  const [polygonBuffer, setPolygonBuffer] = useState(null);

  const [lineBoundary, setLineBoundary] = useState([]);
  const [lineBuffer, setLineBuffer] = useState(null);

  const [workersData, setWorkersData] = useState(
    workers.map(worker => ({
      id: worker.id,
      name: worker.name,
      color: worker.color,
      location: worker.path[0],
      insideTime: 0,
      outsideTime: 0
    }))
  );

  const previousLocationsRef = useRef({});

  useMockMultipleWorkersTracking(setWorkersData);

  const handlePolygonSubmit = data => {

    console.log("Polygon Data:", data);

    setPolygonBoundary(data.points);

    const buffer = createPolygonBuffer(
      data.points,
      data.buffer
    );

    setPolygonBuffer(buffer);
  };

  const handlePolygonRemove = () => {
    setPolygonBoundary([]);
    setPolygonBuffer(null);
  };

  const handleLineSubmit = data => {

    setLineBoundary(data.points);

    const buffer = createLineBuffer(
      data.points,
      data.buffer
    );

    setLineBuffer(buffer);
  };

  const handleLineRemove = () => {
    setLineBoundary([]);
    setLineBuffer(null);
  };

  const handleCircleRemove = () => {
    console.log("Circle Remove Handler Called - Before:", circleBoundary);
    setCircleBoundary(null);
  };

  useEffect(() => {
    // Check if any worker's location changed
    let locationChanged = false;

    workersData.forEach(worker => {
      const prevLoc = previousLocationsRef.current[worker.id];
      const currLoc = worker.location;

      if (!prevLoc || prevLoc.lat !== currLoc.lat || prevLoc.lng !== currLoc.lng) {
        locationChanged = true;
        previousLocationsRef.current[worker.id] = currLoc;
      }
    });

    // Only update times if location changed
    if (!locationChanged) return;

    setWorkersData(prevWorkers => {
      return prevWorkers.map(worker => {
        if (!worker.location) return worker;

        let inside = false;

        if (circleBoundary) {
          inside = isInsideCircle(
            worker.location,
            circleBoundary,
            circleBoundary.radius
          );
        }

        if (polygonBoundary.length > 0) {
          inside = isInsidePolygon(
            worker.location,
            polygonBuffer
          );
        }

        if (!inside && lineBuffer) {
          inside = isInsidePolygon(
            worker.location,
            lineBuffer
          );
        }

        return {
          ...worker,
          insideTime: inside ? worker.insideTime + 5 : worker.insideTime,
          outsideTime: !inside ? worker.outsideTime + 5 : worker.outsideTime
        };
      });
    });

  }, [workersData, circleBoundary, polygonBuffer, lineBoundary, lineBuffer, polygonBoundary]);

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

          <div className="bg-[#0f172a] p-5 rounded-xl border border-white/10 shadow-xl">

            <h3 className="text-lg font-semibold mb-4 text-gray-300">
              Boundary Mode
            </h3>

            <div className="flex gap-3">

              <button
                onClick={() => setMode("circle")}
                className={`flex-1 py-2 rounded-lg font-medium transition text-sm ${mode === "circle"
                    ? "bg-blue-500 shadow-lg shadow-blue-500/30"
                    : "bg-gray-700 hover:bg-gray-600"
                  }`}
              >
                Point
              </button>

              <button
                onClick={() => setMode("polygon")}
                className={`flex-1 py-2 rounded-lg font-medium transition text-sm ${mode === "polygon"
                    ? "bg-green-500 shadow-lg shadow-green-500/30"
                    : "bg-gray-700 hover:bg-gray-600"
                  }`}
              >
                Polygon
              </button>

              <button
                onClick={() => setMode("linear")}
                className={`flex-1 py-2 rounded-lg font-medium transition text-sm ${mode === "linear"
                    ? "bg-purple-500 shadow-lg shadow-purple-500/30"
                    : "bg-gray-700 hover:bg-gray-600"
                  }`}
              >
                Linear
              </button>

            </div>

          </div>

          {/* FORMS */}

          <div className="bg-[#0f172a] p-5 rounded-xl border border-white/10 shadow-xl">

            {mode === "circle" &&
              <CircleForm 
                onSubmit={setCircleBoundary}
                onRemove={handleCircleRemove}
                isDrawn={!!circleBoundary}
              />
            }

            {mode === "polygon" &&
              <PolygonForm 
                onSubmit={handlePolygonSubmit}
                onRemove={handlePolygonRemove}
                isDrawn={polygonBoundary.length > 0}
              />
            }

            {mode === "linear" &&
              <LinearForm 
                onSubmit={handleLineSubmit}
                onRemove={handleLineRemove}
                isDrawn={lineBoundary.length > 0}
              />
            }

          </div>

          {/* STATS */}

          <div className="bg-[#0f172a] p-5 rounded-xl border border-white/10 shadow-xl">

            <h3 className="text-lg font-semibold mb-4 text-gray-300">
              Workers Status
            </h3>

            <div className="space-y-3 max-h-96 overflow-y-auto">

              {workersData.map(worker => (
                <div key={worker.id} className="bg-[#020617] px-4 py-3 rounded-lg border-l-4" style={{ borderColor: worker.color }}>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: worker.color }}
                    ></div>
                    <span className="text-sm font-medium text-white">
                      {worker.name}
                    </span>
                  </div>

                  <div className="text-xs space-y-1 ml-5">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Inside:</span>
                      <span className="text-green-400 font-semibold">
                        {formatTime(worker.insideTime)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Outside:</span>
                      <span className="text-red-400 font-semibold">
                        {formatTime(worker.outsideTime)}
                      </span>
                    </div>
                  </div>

                </div>
              ))}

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
              workersData={workersData}
            />

          </div>

        </main>

      </div>

    </div>

  );
}