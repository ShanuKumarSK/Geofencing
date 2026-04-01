import { useEffect } from "react";

export default function LabourTracker({ setLabourLocation }) {

  useEffect(() => {

    const interval = setInterval(() => {

      const lat = 28.6139 + Math.random() * 0.01;
      const lng = 77.209 + Math.random() * 0.01;

      setLabourLocation({ lat, lng });

    }, 5000); // demo ke liye 5 sec

    return () => clearInterval(interval);

  }, []);

  return null;
}