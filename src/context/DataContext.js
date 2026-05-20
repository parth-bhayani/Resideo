import React, { createContext, useContext, useState, useEffect } from "react";
import { getProperties, getAgents, getBlogPosts } from "../services/api";

// ─── Initial Data ────────────────────────────────────────────────────────────

const initialProperties = [];

const fallbackAgents = [
  {
    id: 1, name: "Melvin Blackwell", title: "Licensed Associate Real Estate Broker",
    email: "melvin.blackwell@resideo.com", phone: "(123) 456-7890",
    image: "https://i.pravatar.cc/400?img=11",
    rating: 5, specialties: "House Sales and Rentals",
    bio: "Using the sophisticated resources of Resideo in San Francisco, Melvin will guide you through what can be considered a most stressful time in your life.",
    listings: []
  },
  {
    id: 2, name: "Alayna Becker", title: "Licensed Associate Real Estate Broker",
    email: "alayna.becker@resideo.com", phone: "(123) 456-7891",
    image: "https://i.pravatar.cc/400?img=47",
    rating: 5, specialties: "House Sales and Sales",
    bio: "Using the sophisticated resources of Resideo in San Francisco, Alayna will guide you through what can be considered a most stressful time in your life.",
    listings: []
  },
  {
    id: 3, name: "Scott Goodwin", title: "Real Estate Agent",
    email: "scott.goodwin@resideo.com", phone: "(123) 456-7892",
    image: "https://i.pravatar.cc/400?img=52",
    rating: 5, specialties: "Residential Properties",
    bio: "Scott brings years of experience in residential real estate to help clients find their perfect home.",
    listings: []
  },
  {
    id: 4, name: "Erika Tillman", title: "Real Estate Agent",
    email: "erika.tillman@resideo.com", phone: "(123) 456-7893",
    image: "https://i.pravatar.cc/400?img=32",
    rating: 5, specialties: "Luxury Homes",
    bio: "Erika specializes in luxury properties and brings a refined approach to every transaction.",
    listings: []
  },
];

const initialAgents = [];

const initialBlogPosts = [
  { id: 1, title: "How Does A Designer Home Look Like", category: "Living Room", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80", excerpt: "Have realistic expectations. Most designers will tell you that, as much as we all love to watch home design shows, their prevalence has done them a bit of a disservice...", featured: true, status: "published" },
  { id: 2, title: "Private Contemporary Home Balancing Openness", category: "Architecture", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", excerpt: "", featured: false, status: "published" },
  { id: 3, title: "What to Expect When Working with an Interior Designer", category: "Architecture", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80", excerpt: "", featured: false, status: "published" },
  { id: 4, title: "How Does A Designer Home Look Like", category: "Living Room", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80", excerpt: "", featured: false, status: "published" },
  { id: 5, title: "Luminous 3 Bedroom Apartment Flaunting Modern Style", category: "Apartments", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80", excerpt: "", featured: false, status: "published" },
  { id: 6, title: "Provocative Home Design Re-Shaping The Landscape", category: "Architecture", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80", excerpt: "", featured: false, status: "published" },
  { id: 7, title: "Subtly Twisting Geometry Inserted in Raw Nature", category: "Architecture", date: "July 7, 2020", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80", excerpt: "", featured: false, status: "published" },
];

const initialInquiries = [];

// ─── Context ─────────────────────────────────────────────────────────────────

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [properties, setProperties] = useState(initialProperties);
  const [agents, setAgents] = useState(initialAgents);
  const [blogPosts, setBlogPosts] = useState(initialBlogPosts);
  const [inquiries, setInquiries] = useState(initialInquiries);

  // ── Fetch from backend on mount ──
  useEffect(() => {
    getProperties().then(setProperties).catch(() => {});
    getAgents().then(data => {
      if (data.length > 0) {
        // Backend agents mein image nahi ho toh fallback image assign karo
        const merged = data.map((agent, i) => ({
          ...agent,
          id: agent.id || agent._id || i + 1,
          image: agent.image || fallbackAgents[i % fallbackAgents.length]?.image,
          listings: Array.isArray(agent.listings) ? agent.listings : [],
          rating: agent.rating || 5,
        }));
        setAgents(merged);
      } else {
        setAgents(fallbackAgents);
      }
    }).catch(() => setAgents(fallbackAgents));
    getBlogPosts().then(data => setBlogPosts(data.length > 0 ? data : initialBlogPosts)).catch(() => {});
  }, []);

  // ── Properties ──
  const addProperty = (prop) =>
    setProperties((prev) => [...prev, { ...prop, id: Date.now(), coords: { top: "50%", left: "50%" } }]);

  const updateProperty = (id, data) =>
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));

  const deleteProperty = (id) =>
    setProperties((prev) => prev.filter((p) => p.id !== id));

  // ── Agents ──
  const addAgent = (agent) =>
    setAgents((prev) => [...prev, { ...agent, id: Date.now(), listings: [], rating: 5, social: ["facebook", "twitter", "linkedin"] }]);

  const updateAgent = (id, data) =>
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)));

  const deleteAgent = (id) =>
    setAgents((prev) => prev.filter((a) => a.id !== id));

  // ── Blog ──
  const addBlogPost = (post) =>
    setBlogPosts((prev) => [...prev, { ...post, id: Date.now(), featured: false }]);

  const updateBlogPost = (id, data) =>
    setBlogPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));

  const deleteBlogPost = (id) =>
    setBlogPosts((prev) => prev.filter((p) => p.id !== id));

  // ── Inquiries ──
  const updateInquiry = (id, data) =>
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));

  const addInquiry = (inq) =>
    setInquiries((prev) => [...prev, { ...inq, id: Date.now(), status: "new" }]);

  return (
    <DataContext.Provider value={{
      properties, addProperty, updateProperty, deleteProperty,
      agents, addAgent, updateAgent, deleteAgent,
      blogPosts, addBlogPost, updateBlogPost, deleteBlogPost,
      inquiries, updateInquiry, addInquiry,
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};

export default DataContext;
