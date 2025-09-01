import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api", // backend Laravel
});

// Ajouter automatiquement le token si présent
const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export default api;
