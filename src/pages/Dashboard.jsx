import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function Dashboard() {
  const [complaints, setComplaints] = useState([]);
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

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === "Pending").length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;

  return (
    <div>

      {/* 🔥 TOP BAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
      }}>
        <div>
          <h2 style={{ margin: 0 }}>Welcome back 👋</h2>
          <p style={{ color: "#64748b" }}>
            {user?.email || "Admin User"}
          </p>
        </div>

        <div style={{
          background: "var(--bg-card)",
          padding: "10px 18px",
          borderRadius: "30px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
        }}>
          {new Date().toDateString()}
        </div>
      </div>

      {/* 🔥 STATS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "25px",
        marginBottom: "40px"
      }}>
        <StatCard title="Total Complaints" value={total} color="#3b82f6" />
        <StatCard title="Pending Issues" value={pending} color="#f59e0b" />
        <StatCard title="Resolved Issues" value={resolved} color="#16a34a" />
      </div>

      {/* 🔥 ACTIVITY SECTION */}
      <div style={{
        background: "var(--bg-card)",
        padding: "25px",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
      }}>
        <h3 style={{ marginBottom: "20px" }}>Recent Activity</h3>

        {complaints.slice(0, 5).map((item) => (
          <div key={item.id} style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 0",
            borderBottom: "1px solid #f1f5f9"
          }}>
            <div>
              <strong>{item.category}</strong>
              <div style={{ fontSize: "13px", color: "#64748b" }}>
                {item.city}
              </div>
            </div>

            <span style={{
              fontSize: "13px",
              fontWeight: "500",
              color:
                item.status === "Resolved"
                  ? "#16a34a"
                  : "#f59e0b"
            }}>
              {item.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div style={{
      background: "var(--bg-card)",
      padding: "25px",
      borderRadius: "16px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
      borderLeft: `5px solid ${color}`
    }}>
      <h4 style={{ color: "#64748b", marginBottom: "10px" }}>
        {title}
      </h4>
      <h2 style={{ margin: 0 }}>{value.toLocaleString()}</h2>
    </div>
  );
}