import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    const saved = localStorage.getItem("todo_user");
    if (saved) {
        const { token } = JSON.parse(saved);
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

const apiService = {

    login: async (email, password) => {
        const response = await api.post("/auth/login", {
            email,
            password,
        });

        return response.data;
    },

    register: async (email, password) => {
        return api.post("/auth/register", { email, password });
    },

    getBoards: async () => {
        const response = await api.get("/boards");
        return response.data;
    },

    createBoard: async (name) => {
        const response = await api.post(
            "/boards",
            null,
            {
                params: { name }
            }
        );
        return response.data;
    },

    getTodos: async (boardId) => {
        const response = await api.get(`/todos/${boardId}`);
        return response.data;
    },

    createTodo: async (boardId, title) => {
        const response = await api.post(
            `/todos?boardId=${boardId}`,
            { title }
        );
        return response.data;
    },
};

export default apiService;
