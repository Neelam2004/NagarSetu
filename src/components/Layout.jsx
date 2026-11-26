import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { motion } from "framer-motion";
import { useEffect } from "react";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  //const role = localStorage.getItem("role");
  const [role, setRole] = useState(localStorage.getItem("role"));

useEffect(() => {
  setRole(localStorage.getItem("role"));
}, []);

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div
      className={dark ? "dark-mode" : ""}
      style={{
  display: "flex",
  minHeight: "100vh",
  background: "var(--bg-main)",
  color: "var(--text-main)"
}}
    >
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Nagar Setu</h2>

        <Link to="/dashboard">Dashboard</Link>
        <Link to="/complaints">Complaints</Link>
        <Link to="/map">City Map</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/support">Support</Link>
        <Link to="/add">Add Complaint</Link>

        <button
          style={{
            marginTop: "40px",
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#ef4444",
            color: "white",
            cursor: "pointer",
          }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Main Section */}
      <div className="main" style={{ flex: 1, padding: "30px" }}>
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "25px",
          }}
        >
          <h3 style={{ margin: 0 }}>
            {role === "admin" ? "Admin Panel 👑" : "User Panel"}
          </h3>

          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {/* Notification */}
            <div
              style={{
                background: "white",
                padding: "8px 12px",
                borderRadius: "30px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
              }}
            >
              🔔
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDark(!dark)}
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "none",
                background: "#2563eb",
                color: "white",
                cursor: "pointer",
              }}
            >
              {dark ? "Light" : "Dark"}
            </button>

            {/* 🔥 Profile Avatar with Admin Pulse */}
            <p>{localStorage.getItem("role")}</p>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background:
                  role === "admin"
                    ? "linear-gradient(45deg,#facc15,#f59e0b)"
                    : "#2563eb",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                animation:
                  role === "admin"
                    ? "pulse 2s infinite"
                    : "none",
              }}
            >
              {role === "admin" ? "👑" : "U"}
            </div>
          </div>
        </div>

        {/* Smooth Page Animation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}