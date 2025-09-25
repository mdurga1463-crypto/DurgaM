import React, { useState } from "react";
import "./BogoOffer.css";

const BogoOffer = () => {
  const [selected, setSelected] = useState(1);

  const offers = [
    { id: 1, units: 1, discount: "10% Off", price: 10, oldPrice: 24 },
    { id: 2, units: 2, discount: "20% Off", price: 18, oldPrice: 24, popular: true },
    { id: 3, units: 3, discount: "30% Off", price: 24, oldPrice: 24 }
  ];

  // State to hold size & color selections for each unit in each offer
  const [selections, setSelections] = useState({
    1: [{ size: "S", color: "Black" }],
    2: [
      { size: "S", color: "Black" },
      { size: "M", color: "White" }
    ],
    3: [
      { size: "S", color: "Black" },
      { size: "M", color: "White" },
      { size: "L", color: "Red" }
    ]
  });

  const handleChange = (offerId, unitIndex, field, value) => {
    setSelections((prev) => {
      const updatedUnits = [...prev[offerId]];
      updatedUnits[unitIndex][field] = value;
      return { ...prev, [offerId]: updatedUnits };
    });
  };

  return (
    <div className="bogo-container">
      <h2 className="title">YAY! It’s BOGO</h2>

      {offers.map((offer) => (
        <div
          key={offer.id}
          className={`offer-box ${selected === offer.id ? "active" : ""}`}
          onClick={() => setSelected(offer.id)}
        >
          <div className="offer-header">
            <input
              type="radio"
              checked={selected === offer.id}
              onChange={() => setSelected(offer.id)}
            />
            <span>{offer.units} Unit{offer.units > 1 ? "s" : ""}</span>
            <span className="discount">{offer.discount}</span>
            <span className="price">${offer.price.toFixed(2)} USD</span>
          </div>

          <div className="old-price">${offer.oldPrice}.00 USD</div>

          {offer.popular && <div className="popular-badge">MOST POPULAR</div>}

          {/* Dropdowns for the selected offer */}
          {selected === offer.id && (
            <div className="dropdowns">
              {selections[offer.id].map((unit, i) => (
                <div key={i} className="row">
                  <label>#{i + 1}</label>
                  <select
                    value={unit.size}
                    onChange={(e) =>
                      handleChange(offer.id, i, "size", e.target.value)
                    }
                  >
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                  </select>
                  <select
                    value={unit.color}
                    onChange={(e) =>
                      handleChange(offer.id, i, "color", e.target.value)
                    }
                  >
                    <option>Black</option>
                    <option>White</option>
                    <option>Red</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="footer">
        <span className="delivery">Free Delivery</span>
        <span className="total">
          Total : ${offers.find((o) => o.id === selected)?.price}.00 USD
        </span>
      </div>

      <button className="add-to-cart">+ Add to Cart</button>
      <div className="powered">Powered by Pumper</div>
    </div>
  );
};

export default BogoOffer;
