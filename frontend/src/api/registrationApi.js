import axios from "axios";

const RegistrationAPI = axios.create({
  baseURL: "https://college-event-hub-backend.onrender.com/api",
});

export default RegistrationAPI;