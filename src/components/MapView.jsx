// import {
//   MapContainer,
//   TileLayer,
//   Circle,
//   Polygon,
//   Polyline,
//   Marker
// } from "react-leaflet";
// import { MapPin } from "lucide-react";

// import "leaflet/dist/leaflet.css";

//   const markerHtml = renderToStaticMarkup(
//     <MapPin color="#22c55e" size={36} />
//   );

//   const customIcon = L.divIcon({
//     html: markerHtml,
//     className: "",
//     iconSize: [36, 36],
//     iconAnchor: [18, 36],
//   });

// export default function MapView({
//   circleBoundary,
//   polygonBoundary,
//   polygonBuffer,
//   lineBoundary,
//   lineBuffer,
//   labourLocation
// }) {




//   return (

//     <MapContainer
//       center={[28.629646, 77.218505]}
//       zoom={16}
//       style={{ height: "780px" }}
//     >

//       <TileLayer
//         attribution="&copy; OpenStreetMap"
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />

//       {circleBoundary && (
//         <Circle
//           center={[circleBoundary.lat, circleBoundary.lng]}
//           radius={circleBoundary.radius}
//           pathOptions={{ color: "green" }}
//         />
//       )}

//       {polygonBuffer && (
//         <Polygon
//           positions={polygonBuffer}
//           pathOptions={{
//             color: "yellow",
//             fillOpacity: 0.3
//           }}
//         />
//       )}

//       {polygonBoundary.length > 0 && (
//         <Polygon
//           positions={polygonBoundary}
//           pathOptions={{
//             color: "green",
//             fillOpacity: 0.4
//           }}
//         />
//       )}

//       {lineBuffer && (
//         <Polygon
//           positions={lineBuffer}
//           pathOptions={{
//             color: "orange",
//             fillOpacity: 0.4
//           }}
//         />
//       )}

//       {lineBoundary.length > 0 && (
//         <Polyline
//           positions={lineBoundary}
//           pathOptions={{ color: "blue" }}
//         />
//       )}

//       {labourLocation && (
//         <Marker position={[labourLocation.lat, labourLocation.lng]} icon={customIcon} />
//       )}

//     </MapContainer>
//   );
// }


import {
  MapContainer,
  TileLayer,
  Circle,
  Polygon,
  Polyline,
  Marker
} from "react-leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import { MapPin } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const markerHtml = renderToStaticMarkup(
  <MapPin color="#c52222" size={36} />
);

const customIcon = L.divIcon({
  html: markerHtml,
  className: "",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

export default function MapView({
  circleBoundary,
  polygonBoundary,
  polygonBuffer,
  lineBoundary,
  lineBuffer,
  labourLocation
}) {
  return (
    <MapContainer
      center={[28.629646, 77.218505]}
      zoom={16}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {circleBoundary && (
        <Circle
          center={[circleBoundary.lat, circleBoundary.lng]}
          radius={circleBoundary.radius}
          pathOptions={{ color: "green" }}
        />
      )}

      {polygonBuffer && (
        <Polygon
          positions={polygonBuffer}
          pathOptions={{ color: "yellow", fillOpacity: 0.3 }}
        />
      )}

      {polygonBoundary.length > 0 && (
        <Polygon
          positions={polygonBoundary}
          pathOptions={{ color: "green", fillOpacity: 0.4 }}
        />
      )}

      {lineBuffer && (
        <Polygon
          positions={lineBuffer}
          pathOptions={{ color: "orange", fillOpacity: 0.4 }}
        />
      )}

      {lineBoundary.length > 0 && (
        <Polyline
          positions={lineBoundary}
          pathOptions={{ color: "blue" }}
        />
      )}

      {labourLocation && (
        <Marker
          position={[labourLocation.lat, labourLocation.lng]}
          icon={customIcon}
        />
      )}
    </MapContainer>
  );
}
