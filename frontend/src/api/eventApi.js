import axios from "axios";

const API = axios.create({
  baseURL: "https://college-event-hub-backend.onrender.com/api",
});

export default API;