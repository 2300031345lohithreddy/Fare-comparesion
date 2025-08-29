import { useState } from "react";
import { compareFares } from "../api/fareService";

function FareForm({ onResult }) {
  const [formData, setFormData] = useState({
    country: "India",
    city: "",
    pickup: "",
    drop: "",
    distance: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await compareFares(formData);
      onResult(result); // Pass result back to parent
    } catch (error) {
      alert("Failed to fetch fares. Check backend logs.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Compare Uber, Ola & Rapido</h2>

      <label>
        Country:
        <input name="country" value={formData.country} onChange={handleChange} />
      </label>
      <label>
        City:
        <input name="city" value={formData.city} onChange={handleChange} />
      </label>
      <label>
        Pickup:
        <input name="pickup" value={formData.pickup} onChange={handleChange} />
      </label>
      <label>
        Drop:
        <input name="drop" value={formData.drop} onChange={handleChange} />
      </label>
      <label>
        Distance (km):
        <input
          type="number"
          name="distance"
          value={formData.distance}
          onChange={handleChange}
        />
      </label>
      <label>
        Time (HH:mm):
        <input name="time" value={formData.time} onChange={handleChange} />
      </label>

      <button type="submit">Compare Fares</button>
    </form>
  );
}

export default FareForm;
