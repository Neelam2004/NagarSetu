import { useState } from "react";

export default function Support() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Support request submitted successfully!");
    setName("");
    setMessage("");
  };

  return (
    <div>
      <h2>Support Center</h2>

      {/* Contact Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginBottom: "30px"
      }}>
        <ContactCard
          title="Call Support"
          value="+91 9876543210"
          link="tel:+919876543210"
          color="#2563eb"
        />

        <ContactCard
          title="Email Support"
          value="support@nagarsetu.com"
          link="mailto:support@nagarsetu.com"
          color="#16a34a"
        />

        <ContactCard
          title="Emergency Helpline"
          value="100 / 112"
          link="tel:100"
          color="#ef4444"
        />
      </div>

      {/* Contact Form */}
      <div style={{
        background: "var(--bg-card)",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
      }}>
        <h3>Send Us a Message</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows="4"
            style={{ ...inputStyle, resize: "none" }}
          ></textarea>

          <button type="submit" style={buttonStyle}>
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}

// 🔥 Contact Card Component
function ContactCard({ title, value, link, color }) {
  return (
    <div style={{
      background: "var(--bg-card)",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
    }}>
      <h4>{title}</h4>
      <a
        href={link}
        style={{
          color,
          fontWeight: "bold",
          textDecoration: "none"
        }}
      >
        {value}
      </a>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "15px",
  borderRadius: "6px",
  background: "var(--bg-input)",
  border: "1px solid #ccc"
};

const buttonStyle = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  background: "#2563eb",
  color: "white",
  cursor: "pointer"
};