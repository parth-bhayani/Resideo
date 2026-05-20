import React, { useState, useEffect } from "react";
import { getAgents, createAgent, updateAgent, deleteAgent } from "../../services/api";
import ImageUploader from "./ImageUploader";

const emptyForm = { name: "", title: "", email: "", phone: "", status: "active", image: "" };

const fallbackAgents = [
  { _id: "1", name: "Melvin Blackwell", title: "Licensed Associate Broker", email: "melvin.blackwell@resideo.com", phone: "(123) 456-7890", listings: 12, status: "active", image: "https://i.pravatar.cc/100?img=11" },
  { _id: "2", name: "Alayna Becker", title: "Licensed Associate Broker", email: "alayna.becker@resideo.com", phone: "(123) 456-7890", listings: 9, status: "active", image: "https://i.pravatar.cc/100?img=47" },
  { _id: "3", name: "Scott Goodwin", title: "Real Estate Agent", email: "scott.goodwin@resideo.com", phone: "(123) 456-7890", listings: 7, status: "active", image: "https://i.pravatar.cc/100?img=52" },
  { _id: "4", name: "Erika Tillman", title: "Real Estate Agent", email: "erika.tillman@resideo.com", phone: "(123) 456-7890", listings: 5, status: "inactive", image: "https://i.pravatar.cc/100?img=32" },
];

const AdminAgents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getAgents();
      setAgents(data.length > 0 ? data : fallbackAgents);
    } catch {
      setAgents(fallbackAgents);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = agents.filter((a) =>
    a.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.email?.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditItem(null); setShowModal(true); };
  const openEdit = (a) => { setForm({ ...a }); setEditItem(a._id); setShowModal(true); };

  const handleSave = async () => {
    if (!form.name || !form.email) return;
    try {
      if (editItem) { await updateAgent(editItem, form); }
      else { await createAgent(form); }
      setShowModal(false);
      fetchData();
    } catch (err) { alert(err.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this agent?")) return;
    try { await deleteAgent(id); fetchData(); }
    catch (err) { alert(err.message); }
  };

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card-header">
          <h3>All Agents ({filtered.length})</h3>
          <div className="admin-card-actions">
            <input className="admin-search-input" placeholder="Search agents..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="admin-btn admin-btn-primary" onClick={openAdd}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
              Add Agent
            </button>
          </div>
        </div>

        <div className="admin-table-wrap">
          {loading ? <div className="admin-empty"><p>Loading...</p></div> : (
            <table className="admin-table">
              <thead>
                <tr><th>Agent</th><th>Email</th><th>Phone</th><th>Listings</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a._id}>
                    <td>
                      <div className="prop-title-cell">
                        {a.image ? (
                          <img
                            className="admin-table-avatar"
                            src={a.image}
                            alt={a.name}
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.nextSibling.style.display = "flex";
                            }}
                          />
                        ) : null}
                        <div style={{
                          width: "36px", height: "36px", borderRadius: "10px",
                          background: "linear-gradient(135deg,#c8a96e,#e0c080)",
                          display: a.image ? "none" : "flex",
                          alignItems: "center", justifyContent: "center",
                          color: "#fff", fontWeight: 700, fontSize: "0.85rem", flexShrink: 0,
                        }}>
                          {a.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{a.name}</strong>
                          <span style={{ display: "block", fontSize: "0.75rem", color: "#aaa" }}>{a.title}</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: "0.83rem" }}>{a.email}</td>
                    <td style={{ fontSize: "0.83rem" }}>{a.phone}</td>
                    <td><strong>{a.listings}</strong></td>
                    <td><span className={`badge badge-${a.status}`}>{a.status}</span></td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button className="admin-btn admin-btn-outline admin-btn-sm" onClick={() => openEdit(a)}>Edit</button>
                        <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => handleDelete(a._id)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr><td colSpan="6"><div className="admin-empty"><p>No agents found.</p></div></td></tr>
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
              <h3>{editItem ? "Edit Agent" : "Add New Agent"}</h3>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>Full Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. John Smith" />
              </div>
              <div className="admin-form-group">
                <label>Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Licensed Broker" />
              </div>
              <div className="admin-form-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="agent@resideo.com" />
              </div>
              <div className="admin-form-group">
                <label>Phone</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(123) 456-7890" />
              </div>
              <div className="admin-form-group">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Photo</label>
                <ImageUploader
                  value={form.image}
                  onChange={(mainUrl) => setForm({ ...form, image: mainUrl })}
                />
              </div>
            </div>
            <div className="admin-form-footer">
              <button className="admin-btn admin-btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-primary" onClick={handleSave}>{editItem ? "Save Changes" : "Add Agent"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAgents;
