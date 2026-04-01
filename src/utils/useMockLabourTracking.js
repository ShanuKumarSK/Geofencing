import { useEffect, useState } from "react";
import { labourPath } from "./mockLabourPath";

export default function useMockLabourTracking(setLabourLocation) {

  const [index, setIndex] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setLabourLocation(labourPath[index]);

      setIndex(prev => {
        if (prev + 1 >= labourPath.length) return 0;
        return prev + 1;
      });

    }, 5000); // demo ke liye 5 sec

    return () => clearInterval(interval);

  }, [index]);
}