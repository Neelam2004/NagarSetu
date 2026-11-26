import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";
//import { collection, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, "complaints"),
    (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComplaints(data);
    }
  );

  return () => unsubscribe();
}, []);

  const handleResolve = async (id) => {
    await updateDoc(doc(db, "complaints", id), {
      status: "Resolved",
    });

    setComplaints((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Resolved" } : item
      )
    );
  };

  const cities = [
    ...new Set(
      complaints
        .map((c) => c.city)
        .filter((city) => city && city.trim() !== "")
    ),
  ];

  const filteredComplaints = complaints.filter((item) => {
    if (!searchCity) return true;
    return item.city === searchCity;
  });

  return (
    <div>

      {/* TOP BAR */}
      <div style={{
        background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
        padding: "25px",
        borderRadius: "16px",
        color: "white",
        marginBottom: "30px"
      }}>
        <h2 style={{ margin: 0 }}>Complaint Management</h2>
        <p style={{ marginTop: "8px", opacity: 0.9 }}>
          Monitor and manage civic issues across cities
        </p>
      </div>

      {/* FILTER SECTION */}
      <div style={{
        background: "var(--bg-card)",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "30px",
        border: "1px solid #e2e8f0"
      }}>
        <label style={{ fontWeight: "500" }}>Filter by City</label>
        <select
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #cbd5e1",
            background: "var(--bg-card)"
          }}
        >
          <option value="">All Cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "25px",
        }}
      >
        {filteredComplaints.map((item) => (
          <div
            key={item.id}
            style={{
              background: "var(--bg-card)",
              padding: "22px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
              transition: "0.3s"
            }}
          >
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px"
            }}>
              <h4 style={{ margin: 0 }}>{item.category}</h4>

              <span
                style={{
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "500",
                  background:
                    item.status === "Resolved"
                      ? "#dcfce7"
                      : "#fef3c7",
                  color:
                    item.status === "Resolved"
                      ? "#166534"
                      : "#92400e",
                }}
              >
                {item.status}
              </span>
            </div>

            <p style={{ color: "#475569", marginBottom: "15px" }}>
              {item.description}
            </p>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "13px",
              color: "#64748b",
              marginBottom: "12px"
            }}>
              <span><strong>City:</strong> {item.city || "N/A"}</span>
              <span><strong>Area:</strong> {item.area || "N/A"}</span>
            </div>

            {item.imageUrl && (
              <img
                src={item.imageUrl}
                alt="complaint"
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  marginBottom: "12px"
                }}
              />
            )}

            {localStorage.getItem("role") === "admin" &&
              item.status !== "Resolved" && (
                <button
                  onClick={() => handleResolve(item.id)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#2563eb",
                    color: "white",
                    fontWeight: "500",
                    cursor: "pointer"
                  }}
                >
                  Mark as Resolved
                </button>
              )}
          </div>
        ))}
      </div>
    </div>
  );
}