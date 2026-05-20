const BASE_URL = "http://localhost:5000/api";

// ─── Helper ───────────────────────────────────────────────
const getToken = () => localStorage.getItem("token");

const headers = (auth = false) => {
  const h = { "Content-Type": "application/json" };
  if (auth) h["Authorization"] = `Bearer ${getToken()}`;
  return h;
};

const handle = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

// ─── Auth ─────────────────────────────────────────────────
export const login = (email, password) =>
  fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ email, password }),
  }).then(handle);

export const register = (name, email, password) =>
  fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ name, email, password }),
  }).then(handle);

// ─── Properties ───────────────────────────────────────────
export const getProperties = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return fetch(`${BASE_URL}/properties${q ? "?" + q : ""}`)
    .then(handle);
};

export const createProperty = (data) =>
  fetch(`${BASE_URL}/properties`, {
    method: "POST",
    headers: headers(true),
    body: JSON.stringify(data),
  }).then(handle);

export const updateProperty = (id, data) =>
  fetch(`${BASE_URL}/properties/${id}`, {
    method: "PUT",
    headers: headers(true),
    body: JSON.stringify(data),
  }).then(handle);

export const deleteProperty = (id) =>
  fetch(`${BASE_URL}/properties/${id}`, {
    method: "DELETE",
    headers: headers(true),
  }).then(handle);

// ─── Users ────────────────────────────────────────────────
export const getUsers = () =>
  fetch(`${BASE_URL}/users`, {
    headers: headers(true),
  }).then(handle);

// ─── Agents ───────────────────────────────────────────────
export const getAgents = () =>
  fetch(`${BASE_URL}/agents`).then(handle);

export const createAgent = (data) =>
  fetch(`${BASE_URL}/agents`, {
    method: "POST",
    headers: headers(true),
    body: JSON.stringify(data),
  }).then(handle);

export const updateAgent = (id, data) =>
  fetch(`${BASE_URL}/agents/${id}`, {
    method: "PUT",
    headers: headers(true),
    body: JSON.stringify(data),
  }).then(handle);

export const deleteAgent = (id) =>
  fetch(`${BASE_URL}/agents/${id}`, {
    method: "DELETE",
    headers: headers(true),
  }).then(handle);

// ─── Blog ─────────────────────────────────────────────────
export const getBlogPosts = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return fetch(`${BASE_URL}/blog${q ? "?" + q : ""}`).then(handle);
};

export const createBlogPost = (data) =>
  fetch(`${BASE_URL}/blog`, {
    method: "POST",
    headers: headers(true),
    body: JSON.stringify(data),
  }).then(handle);

export const updateBlogPost = (id, data) =>
  fetch(`${BASE_URL}/blog/${id}`, {
    method: "PUT",
    headers: headers(true),
    body: JSON.stringify(data),
  }).then(handle);

export const deleteBlogPost = (id) =>
  fetch(`${BASE_URL}/blog/${id}`, {
    method: "DELETE",
    headers: headers(true),
  }).then(handle);

// ─── Inquiries ────────────────────────────────────────────
export const submitInquiry = (data) =>
  fetch(`${BASE_URL}/inquiries`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data),
  }).then(handle);

export const getInquiries = () =>
  fetch(`${BASE_URL}/inquiries`, {
    headers: headers(true),
  }).then(handle);

export const updateInquiryStatus = (id, status) =>
  fetch(`${BASE_URL}/inquiries/${id}/status`, {
    method: "PUT",
    headers: headers(true),
    body: JSON.stringify({ status }),
  }).then(handle);

export const deleteInquiry = (id) =>
  fetch(`${BASE_URL}/inquiries/${id}`, {
    method: "DELETE",
    headers: headers(true),
  }).then(handle);

// ─── Image Upload ──────────────────────────────────────────
export const uploadImages = (files) => {
  const formData = new FormData();
  Array.from(files).forEach((file) => formData.append("images", file));
  return fetch(`${BASE_URL}/upload`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${getToken()}` },
    body: formData,
  }).then(handle);
};
