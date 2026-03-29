import React from "react";
import "./styles.css";

import { useNavigate } from "react-router-dom";

function InventoryPage() {
  const navigate = useNavigate();

  return (
<div className="frame">

  {/* LEFT SIDE */}
  <div className="left-panel">
    <div className="top-buttons">
      <button>Raw Materials</button>
      <button>Marketing</button>
      <button>Automation Level</button>
    </div>

    
  </div>

  {/* RIGHT SIDE BUTTONS */}
  <div className="top-right-buttons">
    <button onClick={() => navigate("/")}>HomeScreen</button>
    <button>Market</button>
    <button onClick={() => navigate("/inventory")}>Inventory</button>
  </div>


      {/* CENTER CARD */}
      <div className="center-box">
        <h2>Inventory</h2>

        <div className="inventory-item">
          <span>Airframe Kit</span>
          <span>120</span>
        </div>

        <div className="inventory-item">
          <span>Water Pump</span>
          <span>84</span>
        </div>

        <div className="inventory-item">
          <span>Nozzle Assembly</span>
          <span>95</span>
        </div>

        <div className="inventory-item">
          <span>Flight Controller</span>
          <span>70</span>
        </div>

        <div className="inventory-item">
          <span>Battery Pack</span>
          <span>140</span>
        </div>

      </div>

    </div>
  );
}

export default InventoryPage;
