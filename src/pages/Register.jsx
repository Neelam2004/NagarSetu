import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!email || !password) {
      setErrorMsg("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");

      await createUserWithEmailAndPassword(auth, email, password);

      localStorage.setItem("role", "user");

      navigate("/dashboard");
    } catch (error) {
      setErrorMsg("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={wrapper}>
      <div style={card}>
        <h2>Create Account 🚀</h2>
        <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
          Join Nagar Setu today
        </p>

        {errorMsg && <div style={errorBox}>{errorMsg}</div>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button onClick={handleRegister} style={button}>
          {loading ? "Creating..." : "Register"}
        </button>

        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          Already have account?{" "}
          <Link to="/" style={{ color: "#3b82f6" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

/* Same styles as Login */

const wrapper = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#0f172a,#1e3a8a)",
};

const card = {
  background: "#1e293b",
  padding: "50px",
  borderRadius: "20px",
  width: "100%",
  maxWidth: "450px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
  color: "white",
};

const input = {
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "12px",
  border: "1px solid #334155",
  background: "#0f172a",
  color: "white",
  outline: "none",
};

const button = {
  width: "100%",
  padding: "15px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(90deg,#2563eb,#3b82f6)",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
};

const errorBox = {
  background: "#7f1d1d",
  color: "#fecaca",
  padding: "10px",
  borderRadius: "8px",
  marginBottom: "15px",
};