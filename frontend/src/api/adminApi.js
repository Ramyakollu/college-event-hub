import axios from "axios";

const AdminAPI = axios.create({
  baseURL: "https://college-event-hub-backend.onrender.com/api",
});

export default AdminAPI;