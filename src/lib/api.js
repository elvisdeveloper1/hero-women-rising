const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "/api"
).replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || "Something went wrong. Please try again.");
    error.status = response.status;
    error.errors = data?.errors || {};
    throw error;
  }

  return data;
}

export const contentApi = {
  getSite: () => request("/content"),
};

export const adminApi = {
  listUsers: () => request("/admin/users"),
  updateUser: (id, data) =>
    request(`/admin/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  getContent: () => request("/admin/content"),
  updateContent: (content) =>
    request("/admin/content", {
      method: "PUT",
      body: JSON.stringify({ content }),
    }),
  getPhotos: () => request("/admin/photos"),
  updatePhotos: (photos) =>
    request("/admin/photos", {
      method: "PUT",
      body: JSON.stringify({ photos }),
    }),
  getMessages: () => request("/admin/messages"),
  updateMessageStatus: (id, status) =>
    request(`/admin/messages/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  getDonations: () => request("/admin/donations"),
  updateDonationStatus: (id, status) =>
    request(`/admin/donations/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

export const authApi = {
  me: () => request("/auth/me"),
  login: (credentials) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  register: (details) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(details),
    }),
  google: (credential) =>
    request("/auth/google", {
      method: "POST",
      body: JSON.stringify({ credential }),
    }),
  forgotPassword: (email) =>
    request("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  resetPassword: (payload) =>
    request("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProfile: (details) =>
    request("/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(details),
    }),
  logout: () => request("/auth/logout", { method: "POST" }),
};

export const publicApi = {
  sendMessage: (payload) =>
    request("/messages", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  submitDonation: (payload) =>
    request("/donations", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export { API_BASE_URL };
