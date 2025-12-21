import api from "./api";

// Adminlarni olish (filter va search bilan)
export const getAdmins = (params) => {
  return api.get("/admins", { params });
};

// Admin qo‘shish
export const createAdmin = (data) => {
  return api.post("/admins", data);
};
