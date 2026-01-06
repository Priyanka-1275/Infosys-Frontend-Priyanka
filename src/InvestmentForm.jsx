import { useState } from "react"; 
import "./InvestmentForm.css";

export default function InvestmentForm() {
  const [formData, setFormData] = useState({
    assetType: "",
    symbol: "",
    units: "",
    avgPrice: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Call your function here
    console.log("createInvestment()", formData);

    // Show success message
    setMessage("🎉 Form submitted successfully!");

    // Clear the form for next submission
    setFormData({
      assetType: "",
      symbol: "",
      units: "",
      avgPrice: ""
    });
  };

  const handleReset = () => {
    setFormData({
      assetType: "",
      symbol: "",
      units: "",
      avgPrice: ""
    });
    setMessage("");
  };

  return (
    <div className="form-container">
      <form className="investment-form" onSubmit={handleSubmit}>
        <h2>Investment Form</h2>

        <label>Asset Type</label>
        <select
          name="assetType"
          value={formData.assetType}
          onChange={handleChange}
        >
          <option value="">Select Asset</option>
          <option value="Stock">Stock</option>
          <option value="Crypto">Crypto</option>
          <option value="Mutual Fund">Mutual Fund</option>
        </select>

        <label>Symbol</label>
        <input
          type="text"
          name="symbol"
          value={formData.symbol}
          onChange={handleChange}
          placeholder="Example: AAPL / BTC"
        />

        <label>Units</label>
        <input
          type="number"
          name="units"
          value={formData.units}
          onChange={handleChange}
        />

        <label>Average Price</label>
        <input
          type="number"
          name="avgPrice"
          value={formData.avgPrice}
          onChange={handleChange}
        />

        <div className="buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleReset} className="reset-btn">
            Reset
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}
