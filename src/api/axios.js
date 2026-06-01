import axios from "axios";

// USERS API
export const usersAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL_USERS,
});

// AUTH API
export const authAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL_AUTH,
});

// CATEGORY API
export const categoryAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL_CATEGORY,
});

//PRODUCT API
export const productAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL_PRODUCT,
});

//ROLES API
export const rolesAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL_ROLES,
});