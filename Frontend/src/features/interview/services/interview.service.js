import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/interview",
  withCredentials: true,
  timeout: 45000, // 45 seconds ke baad hang hone se rok dega
});

const STORAGE_KEY = "readyhire_latest_report";

export const generateReport = async (formData) => {
  const res = await API.post("/generate", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  const report = res.data?.interviewReport ?? res.data;
  if (report) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(report));
  }
  return res;
};

export const getReport = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveReport = (report) => {
  if (report) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(report));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};