import React, { useState } from "react";
import { motion } from "framer-motion";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwP3QjP4hjb2hrRib5lJQox6IyAqWpGBLbHVUngbqfB96qnaGNAEdivNKAZcKjSmssQ/exec";

const EnquiryForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [itinerary, setItinerary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({
          formType: "Enquiry",
          name,
          email,
          field3: itinerary,
        }),
        headers: { "Content-Type": "application/json" },
      });

      alert("✅ Enquiry submitted!");
      setName("");
      setEmail("");
      setItinerary("");
    } catch (err) {
      console.error("Error:", err);
      alert("⚠️ Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form 
    id="enquiry-form" className="enquiry-form" 
    onSubmit={handleSubmit}
    whileInView={{
        scale: [1, 1.05, 1],
        transition: { duration: 0.6 },
      }}
      viewport={{ once: false }} 
    
    >
      <h3>Custom Itinerary Enquiry</h3>
      <input
        type="text"
        placeholder="Name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Which custom itinerary do you want?"
        required
        value={itinerary}
        onChange={(e) => setItinerary(e.target.value)}
      />
      <div className="modal-actions">
        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </motion.form>
  );
};

export default EnquiryForm;
