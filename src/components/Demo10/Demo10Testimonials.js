import React, { useState } from "react";
import "./Demo10Testimonials.css";

const testimonials = [
  {
    id: 0,
    name: "Rebecca Eason",
    quote:
      '"And it\'s no wonder Resideo has shaken things up: As anyone who\'s ever tried to rent or buy property in Washington knows, the experience is loaded with pain points."',
    bg: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: 1,
    name: "James Whitfield",
    quote:
      '"Resideo made the entire home buying process seamless. Their agents are knowledgeable, responsive, and genuinely care about finding the right fit for you."',
    bg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sophia Martins",
    quote:
      '"I found my dream apartment within a week of using Resideo. The neighborhood insights and agent support were unlike anything I\'ve experienced before."',
    bg: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1920&auto=format&fit=crop",
  },
];

const Demo10Testimonials = () => {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section className="demo10-testimonials">
      <div
        className="demo10-testimonials-bg"
        style={{ backgroundImage: `url(${current.bg})` }}
      />

      <div className="demo10-testimonial-card">
        <h3>{current.name}</h3>
        <p>{current.quote}</p>
        <div className="demo10-testimonial-dots">
          {testimonials.map((t) => (
            <button
              key={t.id}
              className={`demo10-testimonial-dot ${active === t.id ? "active" : ""}`}
              onClick={() => setActive(t.id)}
              aria-label={`Testimonial ${t.id + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Demo10Testimonials;
