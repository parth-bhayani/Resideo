import React, { useState, useEffect } from "react";
import { getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost } from "../../services/api";
import ImageUploader from "./ImageUploader";

const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format

const emptyForm = { title: "", category: "Architecture", status: "published", image: "", excerpt: "", featured: false, date: today };

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getBlogPosts();
      setPosts(data);
    } catch (err) {
      setError("Failed to load blog posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = posts.filter((p) =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditItem(null); setShowModal(true); };
  const openEdit = (p) => { setForm({ ...p }); setEditItem(p._id); setShowModal(true); };

  const handleSave = async () => {
    if (!form.title) return;
    try {
      if (editItem) {
        await updateBlogPost(editItem, form);
      } else {
        await createBlogPost(form);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await deleteBlogPost(id);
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
          <h3>Blog Posts ({filtered.length})</h3>
          <div className="admin-card-actions">
            <input className="admin-search-input" placeholder="Search posts..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="admin-btn admin-btn-primary" onClick={openAdd}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
              New Post
            </button>
          </div>
        </div>

        <div className="admin-table-wrap">
          {loading ? <div className="admin-empty"><p>Loading...</p></div> : (
            <table className="admin-table">
              <thead>
                <tr><th>Post</th><th>Category</th><th>Status</th><th>Actions</th></tr>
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
                    <td><span className="badge badge-rent">{p.category}</span></td>
                    <td><span className={`badge ${p.status === "published" ? "badge-active" : "badge-inactive"}`}>{p.status}</span></td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button className="admin-btn admin-btn-outline admin-btn-sm" onClick={() => openEdit(p)}>Edit</button>
                        {p.status === "draft" && (
                          <button
                            className="admin-btn admin-btn-primary admin-btn-sm"
                            onClick={async () => {
                              try { await updateBlogPost(p._id, { ...p, status: "published" }); fetchData(); }
                              catch (err) { alert(err.message); }
                            }}
                          >Publish</button>
                        )}
                        <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => handleDelete(p._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr><td colSpan="4"><div className="admin-empty"><p>No posts found.</p></div></td></tr>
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
              <h3>{editItem ? "Edit Post" : "New Blog Post"}</h3>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="admin-form-grid">
              <div className="admin-form-group full">
                <label>Post Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Enter post title..." />
              </div>
              <div className="admin-form-group">
                <label>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option>Architecture</option>
                  <option>Living Room</option>
                  <option>Apartments</option>
                  <option>Design</option>
                  <option>Interior</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
              <div className="admin-form-group full">
                <label>Image</label>
                <ImageUploader
                  value={form.image}
                  onChange={(mainUrl) => setForm({ ...form, image: mainUrl })}
                />
              </div>
              <div className="admin-form-group full">
                <label>Excerpt</label>
                <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Short description..." />
              </div>
              <div className="admin-form-group">
                <label>Date</label>
                <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="e.g. July 7, 2026" />
              </div>
              <div className="admin-form-group" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <label style={{ marginBottom: 0 }}>Featured Post</label>
                <input type="checkbox" checked={!!form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} style={{ width: "18px", height: "18px", cursor: "pointer" }} />
              </div>
            </div>
            <div className="admin-form-footer">
              <button className="admin-btn admin-btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-primary" onClick={handleSave}>{editItem ? "Save Changes" : "Publish Post"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlog;
