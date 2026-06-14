import axios from "axios";

const API = axios.create({
  baseURL: "https://xeno-crm-backend-y2z4.onrender.com"
});

export default API;