import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Analytics() {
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

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === "Pending").length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;

  //  City-wise Count
  const cityStats = {};
  complaints.forEach((item) => {
    if (item.city) {
      cityStats[item.city] = (cityStats[item.city] || 0) + 1;
    }
  });

  return (

    <div>
      <h2>Analytics Overview</h2>

      {/* Stat Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginBottom: "30px"
      }}>
        <StatCard title="Total Complaints" value={total} color="#3b82f6" />
        <StatCard title="Pending" value={pending} color="#f59e0b" />
        <StatCard title="Resolved" value={resolved} color="#16a34a" />
      </div>
      <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
        marginBottom: "30px"
      }}
    >
      <h3 style={{ marginBottom: "20px" }}>
        Complaint Status Overview
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={[
            { name: "Pending", value: pending },
            { name: "Resolved", value: resolved }
          ]}
        >
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>

      {/* City Breakdown */}
      <h3>City-wise Complaints</h3>

      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
      }}>
        {Object.keys(cityStats).length === 0 ? (
          <p>No city data available</p>
        ) : (
          Object.entries(cityStats).map(([city, count]) => (
            <div
              key={city}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid #eee"
              }}
            >
              <span>{city}</span>
              <strong>{count}</strong>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

//  Reusable Stat Card
function StatCard({ title, value, color }) {
  return (
    
    <div style={{
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
    }}>
      <h4 style={{ marginBottom: "10px" }}>{title}</h4>
      <h2 style={{ color }}>{value}</h2>
    </div>
  );
}