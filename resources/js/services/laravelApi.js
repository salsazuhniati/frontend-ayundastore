import axios from "axios";

const api = axios.create({
    baseURL: "/api",
    headers: {
        "X-Requested-With": "XMLHttpRequest",
        "Content-Type": "application/json",
    },
});

export const laravelApi = {
    // Product APIs
    getProducts: async (page = 1, perPage = 10, search = "") => {
        try {
            const response = await api.get("/products", {
                params: { page, per_page: perPage, search },
            });
            return {
                success: true,
                data: response.data.data || response.data,
                meta: response.data.meta || { last_page: 1 },
            };
        } catch (error) {
            console.error("Error fetching products:", error);
            return {
                success: false,
                data: [],
                meta: { last_page: 1 },
            };
        }
    },

    // Transaction APIs
    getTransactions: async (page = 1, perPage = 20, type = null) => {
        try {
            const response = await api.get("/transactions", {
                params: { page, per_page: perPage, type },
            });
            return {
                success: true,
                data: response.data.data || response.data,
                meta: response.data.meta || { last_page: 1 },
            };
        } catch (error) {
            console.error("Error fetching transactions:", error);
            return {
                success: false,
                data: [],
                meta: { last_page: 1 },
            };
        }
    },

    createTransaction: async (data) => {
        try {
            const response = await api.post("/transactions", data);
            return { success: true, data: response.data };
        } catch (error) {
            console.error("Error creating transaction:", error);
            return {
                success: false,
                error: error.response?.data || error.message,
            };
        }
    },

    createProduct: async (data) => {
        try {
            const response = await api.post("/products", data);
            return { success: true, data: response.data };
        } catch (error) {
            console.error("Error creating product:", error);
            return {
                success: false,
                error: error.response?.data || error.message,
            };
        }
    },

    updateProduct: async (id, data) => {
        try {
            const response = await api.put(`/products/${id}`, data);
            return { success: true, data: response.data };
        } catch (error) {
            console.error("Error updating product:", error);
            return {
                success: false,
                error: error.response?.data || error.message,
            };
        }
    },

    deleteProduct: async (id) => {
        try {
            const response = await api.delete(`/products/${id}`);
            return { success: true, data: response.data };
        } catch (error) {
            console.error("Error deleting product:", error);
            return {
                success: false,
                error: error.response?.data || error.message,
            };
        }
    },
};
