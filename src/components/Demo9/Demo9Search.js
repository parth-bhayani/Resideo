import React, { useState } from "react";
import "./Demo9Search.css";

const Demo9Search = ({ setPage }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [status, setStatus] = useState("All");
  const [address, setAddress] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [propertyType, setPropertyType] = useState("");

  const handleSearch = () => {
    if (setPage) setPage("listings");
  };

  return (
    <section className="demo9-search-section">
      <h2 className="demo9-search-heading">Find Your Future Home</h2>
      <p className="demo9-search-subheading">Let's find a home that's perfect for you</p>

      <div className="demo9-search-box">
        <div className="demo9-search-fields">
          <div className="demo9-search-field">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="All">All</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
              <option value="Sold">Sold</option>
            </select>
          </div>
          <div className="demo9-search-field">
            <label>Address</label>
            <input
              type="text"
              placeholder="Search by City, Neighborhood, or Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        </div>

        {showAdvanced && (
          <div className="demo9-advanced-panel">
            <div className="demo9-search-field">
              <label>Min Price</label>
              <input
                type="number"
                placeholder="No Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div className="demo9-search-field">
              <label>Max Price</label>
              <input
                type="number"
                placeholder="No Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
            <div className="demo9-search-field">
              <label>Bedrooms</label>
              <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}>
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="5">5+</option>
              </select>
            </div>
            <div className="demo9-search-field">
              <label>Property Type</label>
              <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                <option value="">Any</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Condo">Condo</option>
                <option value="Townhouse">Townhouse</option>
              </select>
            </div>
          </div>
        )}

        <div className="demo9-search-actions">
          <button
            className="demo9-advanced-toggle"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            {showAdvanced ? "HIDE ADVANCED SEARCH −" : "SHOW ADVANCED SEARCH +"}
          </button>
          <button className="demo9-search-btn" onClick={handleSearch}>
            Search Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default Demo9Search;
