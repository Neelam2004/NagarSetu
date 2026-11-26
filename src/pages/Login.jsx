import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail
} from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/dashboard");
    });
    return () => unsub();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");

      await signInWithEmailAndPassword(auth, email, password);

      const role =
        email === "admin@nagar.com" ? "admin" : "user";

      localStorage.setItem("role", role);

      navigate("/dashboard");
    } catch (error) {
      setErrorMsg("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    if (!email) {
      setErrorMsg("Enter your email first");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setErrorMsg("Password reset email sent 📧");
    } catch {
      setErrorMsg("Failed to send reset email");
    }
  };

  return (
    <div style={wrapper}>
      <div style={card}>
        <h2 style={{ marginBottom: "10px" }}>
          Welcome Back 👋
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
          Login to continue to Nagar Setu
        </p>

        {errorMsg && (
          <div style={errorBox}>{errorMsg}</div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <div style={{ position: "relative" }}>
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={input}
          />
          <span
            onClick={() => setShow(!show)}
            style={showToggle}
          >
            {show ? "Hide" : "Show"}
          </span>
        </div>

        {/* Forgot Password */}
        <p
          onClick={handleForgot}
          style={forgotStyle}
        >
          Forgot Password?
        </p>

        <button
          onClick={handleLogin}
          style={button}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          Don’t have an account?{" "}
          <Link to="/register" style={{ color: "#3b82f6" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ======= STYLES ======= */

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
  fontSize: "16px",
};

const showToggle = {
  position: "absolute",
  right: "15px",
  top: "16px",
  cursor: "pointer",
  fontSize: "14px",
  color: "#60a5fa",
};

const errorBox = {
  background: "#7f1d1d",
  color: "#fecaca",
  padding: "10px",
  borderRadius: "8px",
  marginBottom: "15px",
};

const forgotStyle = {
  color: "#60a5fa",
  fontSize: "14px",
  cursor: "pointer",
  marginBottom: "15px",
  textAlign: "right"
};