import React, { useState } from "react";
import "./Demo10Search.css";

const Demo10Search = ({ setPage }) => {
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
    <section className="demo10-search-section">
      <h2 className="demo10-search-heading">Find your future home</h2>
      <p className="demo10-search-subheading">
        The houses best suited to your lifestyle, and the agents who know them best.
      </p>

      <div className="demo10-search-box">
        <div className="demo10-search-fields">
          <div className="demo10-search-field">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="All">All</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
              <option value="Sold">Sold</option>
            </select>
          </div>
          <div className="demo10-search-field">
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
          <div className="demo10-advanced-panel">
            <div className="demo10-search-field">
              <label>Min Price</label>
              <input
                type="number"
                placeholder="No Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div className="demo10-search-field">
              <label>Max Price</label>
              <input
                type="number"
                placeholder="No Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
            <div className="demo10-search-field">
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
            <div className="demo10-search-field">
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

        <div className="demo10-search-actions">
          <button
            className="demo10-advanced-toggle"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            {showAdvanced ? "HIDE ADVANCED SEARCH −" : "SHOW ADVANCED SEARCH +"}
          </button>
          <button className="demo10-search-btn" onClick={handleSearch}>
            Search Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default Demo10Search;
