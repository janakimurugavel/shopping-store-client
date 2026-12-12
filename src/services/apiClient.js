import axios from "axios";

// export async function apiFetch(endpoint, options = {}) {
//     const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//         headers: {
//             "Content-Type": "application/json",
//             ...options.headers,
//         },
//         ...options,
//     });

//     const result = await response.text();
//     const resultData = result ? JSON.parse(result) : {};

//     if (!response.ok) {
//         throw new Error(result.message || "Something went wrong");
//     }

//     return resultData;
// }
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
});

export default apiClient;
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }
);


apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLoginRequest = error.config?.url?.includes("/auth/login");

        if (error.response?.status === 401 && !isLoginRequest) {
            localStorage.removeItem("token");
            localStoragec.removeItem("user");
            window.location.assign("/login");
        }

        return Promise.reject(error);
    }
);