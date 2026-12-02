import axios from "axios";
import createAuthApi from "./endpoints/authApi.js";
import createEmployeeApi from "./endpoints/employeeApi.js";
import createManagerApi from "./endpoints/managerApi.js";
import createRoleApi from "./endpoints/roleApi.js";
import createUserPermissionApi from "./endpoints/userPermissionApi.js";
import companiesApi from "./endpoints/companiesApi.js"
import payrollApi from "./endpoints/payrollApi.js"
import { baseURL as baseUrl } from "../constant/index.jsx";
// import { toast } from "react-toastify";

export const postWithFormData = async (api, url, formData) => {
  if (!api || typeof api.post !== "function") {
    throw new Error("Invalid Axios instance provided to postWithFormData.");
  }
  return api.post(url, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const createBackendServer = (baseURL) => {
  const api = axios.create({
    baseURL: `${baseURL}`,
    headers: {
      Accept: "application/json",
      "Ngrok-Skip-Browser-Warning": "true", // 🔥 Bypasses the ngrok warning page
    },
    timeout: 60 * 1000,
  });

  // Request Interceptor to attach the token
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response Interceptor to handle errors
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const token = localStorage.getItem("token");
      if (token && error?.response?.status === 401) {
        localStorage.removeItem("token");
        // toast.error("Your session has expired. Please log in again.");
        setTimeout(() => {
          const location = window.location;
          if (location?.pathname != "/login") {
            window.location.href = `${location?.origin}/login`;
          }
        }, 1000);
      }
      const message =
        error?.response?.data?.data?.error ||
        error?.response?.data?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";
      return Promise.reject(message);
    }
  );

  // ✅ Method to send FormData specifically
  const sendFormData = async (url, formData, method = "POST") => {
    try {
      const response = await api({
        url,
        method,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return {
    ...createAuthApi(api),
    ...createEmployeeApi(api),
    ...createManagerApi(api),
    ...createRoleApi(api),
    ...createUserPermissionApi(api),
    ...companiesApi(api),
    ...payrollApi(api),
    sendFormData,
  };
};

const apis = createBackendServer(baseUrl);

export default apis;
