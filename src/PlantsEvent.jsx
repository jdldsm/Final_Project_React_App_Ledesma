import React, { useState } from "react";
import "./PlantsEvent.css";
import TotalCost from "./TotalCost";
import { toggleCareSelection } from "./careSlice";
import { incrementAddonsQuantity, decrementAddonsQuantity } from "./addonsSlice";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "./plantsSlice";

const PlantsEvent = () => {
  const [showItems, setShowItems] = useState(false);
  const plants = useSelector((state) => state.plants);
  const addons = useSelector((state) => state.addons);
  const care = useSelector((state) => state.care);
  const dispatch = useDispatch();

  // Handlers
  const handleAddPlant = (index) => dispatch(incrementQuantity(index));
  const handleRemovePlant = (index) => dispatch(decrementQuantity(index));
  const handleAddAddon = (index) => dispatch(incrementAddonsQuantity(index));
  const handleRemoveAddon = (index) => dispatch(decrementAddonsQuantity(index));
  const handleCareToggle = (index) => dispatch(toggleCareSelection(index));

  // Collect all selected items
  const getItems = () => {
    const items = [];
    plants.forEach((item) => {
      if (item.quantity > 0) items.push({ ...item, type: "plant" });
    });
    addons.forEach((item) => {
      if (item.quantity > 0) items.push({ ...item, type: "addon" });
    });
    care.forEach((item) => {
      if (item.selected) items.push({ ...item, type: "care" });
    });
    return items;
  };

  const items = getItems();

  // Display items in the table
  const ItemsDisplay = ({ items }) => (
    <div className="display_box1">
      {items.length === 0 && <p>No items selected</p>}
      <table className="table_item_data">
        <thead>
          <tr>
            <th>Name</th>
            <th>Unit Cost</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const qty = item.type === "care" ? 1 : item.quantity;
            const subtotal = item.cost * qty;
            return (
              <tr key={index}>
                <td>{item.name}</td>
                <td>${item.cost}</td>
                <td>{item.type === "care" ? "—" : qty}</td>
                <td>${subtotal}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  // Calculate totals
  const calculateTotal = (section) => {
    let total = 0;
    if (section === "plants") plants.forEach((i) => (total += i.cost * i.quantity));
    if (section === "addons") addons.forEach((i) => (total += i.cost * i.quantity));
    if (section === "care") care.forEach((i) => i.selected && (total += i.cost));
    return total;
  };

  const totals = {
    plants: calculateTotal("plants"),
    addons: calculateTotal("addons"),
    care: calculateTotal("care"),
  };

  return (
    <>
      <navbar className="navbar_event_conference">
        <div className="company_logo">Household Plants Shopping Cart</div>
        <div className="left_navbar">
          <div className="nav_links">
            <a href="#plants">Plants</a>
            <a href="#addons">Add-ons</a>
            <a href="#care">Plant Care</a>
          </div>
          <button className="details_button" onClick={() => setShowItems(!showItems)}>
            {showItems ? "Back" : "Show Details"}
          </button>
        </div>
      </navbar>

      <div className="main_container">
        {!showItems ? (
          <div className="items-information">
            {/* Plants Section */}
            <div id="plants" className="venue_container container_main">
              <div className="text"><h1>Plant Selection</h1></div>
              <div className="venue_selection">
                {plants.map((item, index) => (
                  <div className="venue_main" key={index}>
                    <div className="img"><img src={item.img} alt={item.name} /></div>
                    <div className="text">{item.name}</div>
                    <div>${item.cost}</div>
                    <div className="button_container">
                      <button
                        className={item.quantity === 0 ? "btn-warning btn-disabled" : "btn-warning"}
                        onClick={() => handleRemovePlant(index)}
                      >
                        &#8211;
                      </button>
                      <span className="selected_count">{item.quantity}</span>
                      <button className="btn-success" onClick={() => handleAddPlant(index)}>
                        &#43;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${totals.plants}</div>
            </div>

            {/* Add-ons Section */}
            <div id="addons" className="venue_container container_main">
              <div className="text"><h1>Add-ons Selection</h1></div>
              <div className="addons_selection">
                {addons.map((item, index) => (
                  <div className="av_data venue_main" key={index}>
                    <div className="img"><img src={item.img} alt={item.name} /></div>
                    <div className="text">{item.name}</div>
                    <div>${item.cost}</div>
                    <div className="addons_btn">
                      <button className="btn-warning" onClick={() => handleRemoveAddon(index)}>
                        &ndash;
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button className="btn-success" onClick={() => handleAddAddon(index)}>
                        &#43;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${totals.addons}</div>
            </div>

            {/* Care Section */}
            <div id="care" className="venue_container container_main">
              <div className="text"><h1>Plant Care Services</h1></div>
              <div className="meal_selection">
                {care.map((item, index) => (
                  <div className="meal_item" key={index}>
                    <div className="inner">
                      <input
                        type="checkbox"
                        id={`care_${index}`}
                        checked={item.selected}
                        onChange={() => handleCareToggle(index)}
                      />
                      <label htmlFor={`care_${index}`}>{item.name}</label>
                    </div>
                    <div className="meal_cost">${item.cost}</div>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${totals.care}</div>
            </div>
          </div>
        ) : (
          <div className="total_amount_detail">
            {/* Show Details works */}
            <TotalCost totalCosts={totals} ItemsDisplay={() => <ItemsDisplay items={items} />} />
          </div>
        )}
      </div>
    </>
  );
};

export default PlantsEvent;
