import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_BASE_URL,
	timeout: 30000,
});

export const authConfig = async (getToken) => ({
	headers: { Authorization: `Bearer ${await getToken()}` },
});

export default api;
