import React, { useState } from "react";
import "./Listings.css";
import { useData } from "../../context/DataContext";

const Listings = () => {
    const { properties: propertiesData } = useData();
    const [searchTerm, setSearchTerm] = useState("");
    const [propertyType, setPropertyType] = useState("All");
    const [zoom, setZoom] = useState(1);
    const [isSaved, setIsSaved] = useState(false);

    const handleSaveSearch = () => {
        setIsSaved(true);
        alert("Search saved! You will be notified of new properties matching these criteria.");
        setTimeout(() => setIsSaved(false), 3000);
    };

    const handleZoom = (delta) => {
        setZoom(prev => Math.min(Math.max(prev + delta, 1), 2));
    };

    const filteredProperties = propertiesData.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = propertyType === "All" || p.title.toLowerCase().includes(propertyType.toLowerCase().slice(0, -1)); // rudimentary check
        return matchesSearch && matchesType;
    });

    return (
        <div className="listings-page">
            {/* Left Column: Property List & Search */}
            <div className="listings-content">
                <div className="search-filter-section">
                    <div className="filter-bar">
                        <select className="filter-select" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                            <option>All</option>
                            <option>Apartment</option>
                            <option>Studio</option>
                            <option>Flat</option>
                            <option>Suite</option>
                        </select>
                        <div className="search-input-wrapper">
                            <input
                                type="text"
                                placeholder="Search by City, Neighborhood, or Address"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="search-trigger-btn">🔍</button>
                        </div>
                    </div>

                    <div className="results-header">
                        <div className="results-count">1 - {filteredProperties.length} of {propertiesData.length} Results</div>
                        <div className="action-buttons">
                            <button 
                                className={`save-search-btn ${isSaved ? "saved" : ""}`}
                                onClick={handleSaveSearch}
                            >
                                {isSaved ? "Saved ✓" : "Save Search"}
                            </button>
                            <select className="sort-select">
                                <option>Default Sort</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Newest First</option>
                            </select>
                            <div className="view-toggle-btn" title="Toggle View">
                                <span>🗺️</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="properties-grid">
                    {filteredProperties.length > 0 ? (
                        filteredProperties.map((property) => (
                            <div className="property-card" key={property._id || property.id} onClick={() => alert(`Viewing ${property.title}`)}>
                                <div className="property-image-wrapper">
                                    <img src={property.image} alt={property.title} />
                                    {(property.featured || property.status === "featured") && <span className="featured-badge">Featured</span>}
                                    <div className="property-info">
                                        <div className="property-title">{property.title}</div>
                                        <div className="property-price">{property.price}</div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: "center", padding: "40px", width: "100%" }}>
                            <h3>No properties found matching your criteria.</h3>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column: Map Simulation */}
            <div className="map-container">
                <div className="map-transform-layer" style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}>
                    {/* Background mock map image layer */}
                    <div className="map-image-base"></div>
                    
                    {/* Mock map markers */}
                    {filteredProperties.map(property => (
                        <div
                            key={property._id || property.id}
                            className="map-marker"
                            style={{ 
                                top: property.coords?.top || "50%", 
                                left: property.coords?.left || "50%"
                            }}
                            onClick={(e) => { e.stopPropagation(); alert(`Selecting ${property.title}`); }}
                        >
                            {property.price?.split(' ')[0]}
                        </div>
                    ))}
                </div>

                {/* Fixed Overlays (Controls that don't zoom) */}
                <div className="map-controls">
                    <button className="fullscreen-btn" onClick={() => alert("Entering fullscreen...")}>⛶</button>
                    <button className="zoom-btn" onClick={() => handleZoom(0.2)}>+</button>
                    <button className="zoom-btn" onClick={() => handleZoom(-0.2)}>−</button>
                </div>
            </div>
        </div>
    );
};

export default Listings;
