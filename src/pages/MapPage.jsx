import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function MapPage() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "complaints"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComplaints(data);
    };

    fetchData();
  }, []);

  useEffect(() => {
    const map = L.map("map").setView([25.3176, 82.9739], 6);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    //  City Coordinates Mapping
    const cityCoordinates = {
      Varanasi: [25.3176, 82.9739],
      Bhopal: [23.2599, 77.4126],
    };

    complaints.forEach((item) => {
      const coords = cityCoordinates[item.city];

      if (coords) {
        const marker = L.circleMarker(coords, {
          radius: 8,
          color: item.status === "Resolved" ? "green" : "orange",
          fillOpacity: 0.8,
        }).addTo(map);

        marker.bindPopup(`
          <strong>${item.category}</strong><br/>
          ${item.description}<br/>
          Status: ${item.status}
        `);
      }
    });

    return () => map.remove();
  }, [complaints]);

  return (
    <div>
      <h2>City Complaint Map</h2>
      <div
        id="map"
        style={{
          height: "500px",
          borderRadius: "12px",
        }}
      ></div>
    </div>
  );
}