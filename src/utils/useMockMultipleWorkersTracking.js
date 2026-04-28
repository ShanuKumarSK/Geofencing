import { useEffect, useState } from "react";
import { workers } from "./mockMultipleWorkers";

export default function useMockMultipleWorkersTracking(setWorkersLocations) {
  const [indices, setIndices] = useState(
    workers.reduce((acc, worker) => {
      acc[worker.id] = 0;
      return acc;
    }, {})
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setWorkersLocations(prevWorkers => {
        return prevWorkers.map(worker => {
          const currentIndex = indices[worker.id] || 0;
          const currentPath = workers.find(w => w.id === worker.id)?.path || [];
          
          return {
            ...worker,
            location: currentPath[currentIndex] || worker.location
          };
        });
      });

      setIndices(prevIndices => {
        const newIndices = { ...prevIndices };
        workers.forEach(worker => {
          const currentIndex = prevIndices[worker.id] || 0;
          const pathLength = worker.path.length;
          newIndices[worker.id] = (currentIndex + 1) % pathLength;
        });
        return newIndices;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [setWorkersLocations, indices]);
}
