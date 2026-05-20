import React, { useState, useEffect } from "react";
import { getInquiries, updateInquiryStatus, deleteInquiry } from "../../services/api";

const AdminInquiries = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No token found. Please login again.");
        return;
      }
      const data = await getInquiries();
      setItems(data);
    } catch (err) {
      // Token invalid/expired — clear karo aur page reload karo
      if (err.message?.includes("Admin access") || err.message?.includes("Invalid") || err.message?.includes("expired")) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("adminUser");
        window.location.reload();
        return;
      }
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = items.filter((i) =>
    i.name?.toLowerCase().includes(search.toLowerCase()) ||
    i.property?.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatus = async (id, status) => {
    try {
      await updateInquiryStatus(id, status);
      fetchData();
      if (selected?._id === id) setSelected({ ...selected, status });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this inquiry?")) return;
    try {
      await deleteInquiry(id);
      setSelected(null);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr", gap: "20px" }}>
      <div>
        {error && <div style={{ background: "#fff0f0", color: "#c00", padding: "12px 16px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.85rem" }}>{error}</div>}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Inquiries ({filtered.length})</h3>
            <div className="admin-card-actions">
              <input className="admin-search-input" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="admin-table-wrap">
            {loading ? <div className="admin-empty"><p>Loading...</p></div> : (
              <table className="admin-table">
                <thead>
                  <tr><th>From</th><th>Property</th><th>Date</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filtered.map((i) => (
                    <tr key={i._id} style={{ cursor: "pointer" }} onClick={() => setSelected(i)}>
                      <td>
                        <strong style={{ display: "block", fontSize: "0.85rem" }}>{i.name}</strong>
                        <span style={{ fontSize: "0.75rem", color: "#aaa" }}>{i.email}</span>
                      </td>
                      <td style={{ fontSize: "0.83rem" }}>{i.property}</td>
                      <td style={{ fontSize: "0.82rem", color: "#888" }}>{new Date(i.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge ${i.status === "new" ? "badge-featured" : i.status === "replied" ? "badge-active" : "badge-inactive"}`}>
                          {i.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "6px" }} onClick={(e) => e.stopPropagation()}>
                          {i.status !== "replied" && (
                            <button className="admin-btn admin-btn-outline admin-btn-sm" onClick={() => handleStatus(i._id, "replied")}>Reply</button>
                          )}
                          <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => handleDelete(i._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && !loading && (
                    <tr><td colSpan="5"><div className="admin-empty"><p>No inquiries found.</p></div></td></tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <div className="admin-card" style={{ height: "fit-content" }}>
          <div className="admin-modal-header" style={{ padding: "18px 20px" }}>
            <h3>Inquiry Detail</h3>
            <button className="admin-modal-close" onClick={() => setSelected(null)}>×</button>
          </div>
          <div style={{ padding: "20px" }}>
            <p style={{ margin: "0 0 4px", fontWeight: 700, fontSize: "0.95rem" }}>{selected.name}</p>
            <p style={{ margin: "0 0 16px", fontSize: "0.8rem", color: "#aaa" }}>{selected.email}</p>
            {selected.property && (
              <div style={{ background: "#f5f5f5", borderRadius: "6px", padding: "12px 14px", marginBottom: "16px" }}>
                <p style={{ margin: "0 0 4px", fontSize: "0.75rem", color: "#aaa", textTransform: "uppercase" }}>Property</p>
                <p style={{ margin: 0, fontSize: "0.88rem", fontWeight: 600 }}>{selected.property}</p>
              </div>
            )}
            <div style={{ background: "#f5f5f5", borderRadius: "6px", padding: "12px 14px", marginBottom: "20px" }}>
              <p style={{ margin: "0 0 6px", fontSize: "0.75rem", color: "#aaa", textTransform: "uppercase" }}>Message</p>
              <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.7, color: "#333" }}>{selected.message}</p>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button className="admin-btn admin-btn-primary" style={{ flex: 1 }} onClick={() => handleStatus(selected._id, "replied")}>Mark Replied</button>
              <button className="admin-btn admin-btn-outline" onClick={() => handleStatus(selected._id, "closed")}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInquiries;
