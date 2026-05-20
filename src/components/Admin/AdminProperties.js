import React, { useState, useEffect } from "react";
import { getProperties, createProperty, updateProperty, deleteProperty, getAgents } from "../../services/api";
import ImageUploader from "./ImageUploader";

const emptyForm = { title: "", price: "", type: "sale", status: "active", beds: "", baths: "", sqft: "", agent: "", image: "" };

const fallbackAgents = [
  { _id: "1", name: "Melvin Blackwell" },
  { _id: "2", name: "Alayna Becker" },
  { _id: "3", name: "Scott Goodwin" },
  { _id: "4", name: "Erika Tillman" },
];

const AdminProperties = () => {
  const [properties, setProperties] = useState([]);
  const [agentsList, setAgentsList] = useState(fallbackAgents);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getProperties();
      setProperties(data);
    } catch (err) {
      setError("Failed to load properties. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const fetchAgents = async () => {
    try {
      const data = await getAgents();
      if (data.length > 0) setAgentsList(data);
    } catch {
      // use fallback
    }
  };

  useEffect(() => { fetchData(); fetchAgents(); }, []);

  const filtered = properties.filter((p) => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase()) || p.agent?.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "all" || p.type === filterType;
    return matchSearch && matchType;
  });

  const openAdd = () => { setForm(emptyForm); setEditItem(null); setShowModal(true); };
  const openEdit = (p) => { setForm({ ...p }); setEditItem(p._id); setShowModal(true); };

  const handleSave = async () => {
    if (!form.title || !form.price) return;
    try {
      if (editItem) {
        await updateProperty(editItem, form);
      } else {
        await createProperty(form);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    try {
      await deleteProperty(id);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      {error && <div style={{ background: "#fff0f0", color: "#c00", padding: "12px 16px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.85rem" }}>{error}</div>}
      <div className="admin-card">
        <div className="admin-card-header">
          <h3>All Properties ({filtered.length})</h3>
          <div className="admin-card-actions">
            <input className="admin-search-input" placeholder="Search properties..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="admin-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
            <button className="admin-btn admin-btn-primary" onClick={openAdd}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
              Add Property
            </button>
          </div>
        </div>

        <div className="admin-table-wrap">
          {loading ? (
            <div className="admin-empty"><p>Loading...</p></div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Property</th><th>Price</th><th>Type</th><th>Beds/Baths</th><th>Agent</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="prop-title-cell">
                        {p.image && <img className="admin-table-img" src={p.image} alt={p.title} />}
                        <strong>{p.title}</strong>
                      </div>
                    </td>
                    <td><strong>{p.price}</strong></td>
                    <td><span className={`badge badge-${p.type}`}>{p.type === "sale" ? "For Sale" : "For Rent"}</span></td>
                    <td style={{ color: "#888", fontSize: "0.82rem" }}>{p.beds} BD | {p.baths} BA | {p.sqft} SF</td>
                    <td style={{ fontSize: "0.85rem" }}>{p.agent}</td>
                    <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button className="admin-btn admin-btn-outline admin-btn-sm" onClick={() => openEdit(p)}>Edit</button>
                        <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => handleDelete(p._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr><td colSpan="7"><div className="admin-empty"><p>No properties found.</p></div></td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>{editItem ? "Edit Property" : "Add New Property"}</h3>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="admin-form-grid">
              <div className="admin-form-group full">
                <label>Property Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Awesome Interior Apartment" />
              </div>
              <div className="admin-form-group">
                <label>Price</label>
                <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="e.g. $1,240,000" />
              </div>
              <div className="admin-form-group">
                <label>Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Bedrooms</label>
                <input type="number" value={form.beds} onChange={(e) => setForm({ ...form, beds: e.target.value })} />
              </div>
              <div className="admin-form-group">
                <label>Bathrooms</label>
                <input type="number" value={form.baths} onChange={(e) => setForm({ ...form, baths: e.target.value })} />
              </div>
              <div className="admin-form-group">
                <label>Square Feet</label>
                <input type="number" value={form.sqft} onChange={(e) => setForm({ ...form, sqft: e.target.value })} />
              </div>
              <div className="admin-form-group">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="active">Active</option>
                  <option value="featured">Featured</option>
                  <option value="sold">Sold</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Agent</label>
                <select value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })}>
                  <option value="">Select Agent</option>
                  {agentsList.map((a) => (
                    <option key={a._id} value={a.name}>{a.name}</option>
                  ))}
                </select>
              </div>
              <div className="admin-form-group full">
                <label>Images</label>
                <ImageUploader
                  value={form.image}
                  onChange={(mainUrl, allUrls) => setForm({ ...form, image: mainUrl, images: allUrls })}
                />
              </div>
            </div>
            <div className="admin-form-footer">
              <button className="admin-btn admin-btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-primary" onClick={handleSave}>{editItem ? "Save Changes" : "Add Property"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProperties;
