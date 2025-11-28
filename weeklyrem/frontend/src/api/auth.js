// src/api/auth.js
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const loginUser = (data) => axios.post(`${API_URL}/login`, data);
export const signupUser = (data) => axios.post(`${API_URL}/signup`, data);
