import React, { useState } from "react";
import "./App.css";
import PlantsEvent from "./PlantsEvent"; // ✅ Correct new import
import AboutUs from "./AboutUs";

function App() {
  const [showShop, setShowShop] = useState(false);

  return (
    <>
      <header className="first_page">
        <div className="main_event">
          <div className="first_page_name_btn">
            <h1 className="budget_heading">Household Plants Shopping Cart</h1>
            <p className="budget_sentence">Bring nature closer to your home! </p>
            <div className="getstarted_btn">
              <button onClick={() => setShowShop(true)} className="get-started-btn">
                Start Shopping
              </button>
            </div>
          </div>
          <div className="aboutus_main">
            <AboutUs />
          </div>
        </div>
      </header>

      <div className={`event-list-container ${showShop ? "visible" : ""}`}>
        <PlantsEvent />
      </div>
    </>
  );
}

export default App;
