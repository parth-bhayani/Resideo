import React, { useState, useRef } from "react";
import { uploadImages } from "../../services/api";

const ImageUploader = ({ value, onChange }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(value ? [value] : []);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const handleFiles = async (files) => {
    if (!files.length) return;
    setError("");
    setUploading(true);
    try {
      const data = await uploadImages(files);
      const newUrls = data.urls;
      setPreview((prev) => [...prev, ...newUrls]);
      // Pass first image as main image, all as comma-separated
      onChange(newUrls[0], [...preview, ...newUrls]);
    } catch (err) {
      setError("Upload failed. Make sure backend is running.");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const removeImage = (url) => {
    const updated = preview.filter((u) => u !== url);
    setPreview(updated);
    onChange(updated[0] || "", updated);
  };

  return (
    <div>
      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current.click()}
        style={{
          border: "2px dashed #e0e0e0",
          borderRadius: "10px",
          padding: "24px",
          textAlign: "center",
          cursor: "pointer",
          background: "#fafafa",
          transition: "border-color 0.2s",
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = "#c8a96e"}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = "#e0e0e0"}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={(e) => handleFiles(e.target.files)}
        />
        {uploading ? (
          <p style={{ margin: 0, color: "#888", fontSize: "0.85rem" }}>Uploading...</p>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5" width="32" height="32" style={{ marginBottom: "8px" }}>
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#888" }}>
              Click or drag images here<br/>
              <span style={{ fontSize: "0.75rem" }}>PNG, JPG, WEBP — max 5MB each, up to 10 images</span>
            </p>
          </>
        )}
      </div>

      {error && <p style={{ color: "#e8365d", fontSize: "0.78rem", marginTop: "6px" }}>{error}</p>}

      {/* Or paste URL */}
      <div style={{ marginTop: "10px", display: "flex", gap: "8px", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Or paste image URL..."
          style={{ flex: 1, padding: "8px 12px", border: "1px solid #e0e0e0", borderRadius: "8px", fontSize: "0.82rem", outline: "none" }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.target.value) {
              const url = e.target.value.trim();
              setPreview((prev) => [...prev, url]);
              onChange(url, [...preview, url]);
              e.target.value = "";
            }
          }}
        />
        <span style={{ fontSize: "0.72rem", color: "#aaa" }}>Press Enter</span>
      </div>

      {/* Preview grid */}
      {preview.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
          {preview.map((url, i) => (
            <div key={i} style={{ position: "relative", width: "80px", height: "60px" }}>
              <img
                src={url}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px", border: i === 0 ? "2px solid #c8a96e" : "1px solid #e0e0e0" }}
              />
              {i === 0 && (
                <span style={{ position: "absolute", top: "2px", left: "2px", background: "#c8a96e", color: "#fff", fontSize: "0.55rem", padding: "1px 4px", borderRadius: "3px", fontWeight: 700 }}>MAIN</span>
              )}
              <button
                onClick={(e) => { e.stopPropagation(); removeImage(url); }}
                style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "50%", background: "#e8365d", border: "none", color: "#fff", fontSize: "10px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}
              >×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
