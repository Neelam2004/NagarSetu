import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";

export default function AddComplaint() {
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [imageBase64, setImageBase64] = useState("");

  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImageBase64(reader.result);
    };
  };

  const handleSubmit = async () => {
    if (!state || !city || !category || !description) {
      alert("Please fill all required fields");
      return;
    }

    await addDoc(collection(db, "complaints"), {
      category,
      description,
      state,
      city,
      area,
      imageUrl: imageBase64,
      status: "Pending",
      createdAt: new Date(),
    });

    navigate("/dashboard");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "var(--bg-card)",
          padding: "35px",
          borderRadius: "18px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.06)",
        }}
      >
        <h2 style={{ marginBottom: "5px" }}>Submit New Complaint</h2>
        <p style={{ color: "#64748b", marginBottom: "30px" }}>
          Provide detailed information for faster resolution
        </p>

        {/* Grid Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          <FormSelect
            label="State"
            value={state}
            onChange={setState}
            options={["Madhya Pradesh", "Uttar Pradesh"]}
          />

          <FormSelect
            label="City"
            value={city}
            onChange={setCity}
            options={["Bhopal", "Varanasi"]}
          />

          <FormInput
            label="Area"
            value={area}
            onChange={setArea}
          />

          <FormSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={[
              "Road Damage",
              "Garbage Issue",
              "Water Leakage",
              "Street Light",
            ]}
          />
        </div>

        {/* Description */}
        <div style={{ marginTop: "20px" }}>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            style={textareaStyle}
          />
        </div>

        {/* Image Upload */}
        <div style={{ marginTop: "20px" }}>
          <label>Upload Image (optional)</label>
          <input
            type="file"
            onChange={handleImageChange}
            style={{ marginTop: "10px" }}
          />

          {imageBase64 && (
            <img
              src={imageBase64}
              alt="preview"
              style={{
                marginTop: "15px",
                width: "150px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          style={{
            marginTop: "30px",
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
            color: "white",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Submit Complaint
        </button>
      </div>
    </div>
  );
}

/* Reusable Input */
function FormInput({ label, value, onChange }) {
  return (
    <div>
      <label>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      />
    </div>
  );
}

function FormSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label>{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      >
        <option value="">Select {label}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  background: "var(--bg-card)",
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  background: "var(--bg-card)",
};