import React from "react";

const features = ["Buy a home", "Sell a home", "Rent a home"];

const Demo8Features = () => {
  return (
    <div style={{ display:"flex", width:"100%", minHeight:"460px", fontSize:0 }}>
      <div style={{ flex:1, overflow:"hidden", fontSize:"1rem" }}>
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=800&auto=format&fit=crop"
          alt="Modern home"
          style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
        />
      </div>
      <div style={{
        flex:1,
        background:"#111",
        padding:"60px 56px",
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        boxSizing:"border-box",
        fontSize:"1rem",
      }}>
        <p style={{ fontSize:"1.6rem", fontWeight:700, color:"#fff", margin:"0 0 16px", lineHeight:1.4, fontFamily:"'Playfair Display',serif" }}>
          Search Smarter, From Anywhere
        </p>
        <p style={{ fontSize:"0.9rem", color:"rgba(255,255,255,0.7)", lineHeight:1.8, margin:"0 0 36px" }}>
          Whether you're buying, selling or renting, we can help you move forward.
        </p>
        <div>
          {features.map((item, i) => (
            <div key={i} style={{
              display:"flex", alignItems:"center", gap:"14px", padding:"16px 0",
              borderTop:"1px solid rgba(255,255,255,0.1)",
              borderBottom: i===features.length-1 ? "1px solid rgba(255,255,255,0.1)" : "none",
            }}>
              <span style={{ color:"#c8a96e", fontWeight:700, fontSize:"1.2rem" }}>+</span>
              <span style={{ color:"#fff", fontWeight:600, fontSize:"0.95rem" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Demo8Features;
