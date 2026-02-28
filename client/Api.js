import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

// Create axios instance
export const Api = axios.create({
    baseURL: API_BASE_URL
});
