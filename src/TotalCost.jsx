import React from "react";
import "./TotalCost.css";

const TotalCost = ({ totalCosts = {}, ItemsDisplay }) => {
  const total = (Number(totalCosts.plants) || 0) + (Number(totalCosts.addons) || 0) + (Number(totalCosts.care) || 0);

  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          <div className="preheading"><h3>Total cost for your plants</h3></div>
        </div>
        <div>
          <h2 id="pre_fee_cost_display" className="price">${total}</h2>
          <div className="render_items">{ItemsDisplay && <ItemsDisplay />}</div>
        </div>
      </div>
    </div>
  );
};

export default TotalCost;
