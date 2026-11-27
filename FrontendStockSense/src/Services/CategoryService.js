import api from "./api";

const Base_url = "/category";

export const getCategories = () => {
    return api.get(`${Base_url}/getAll`);
};

export const createCategory = (requestBody) => {
    return api.post(`${Base_url}/create`, requestBody);
};

export const getCategoryById = (id) => {
    return api.get(`${Base_url}/${id}`);
};

export const updateCategory = (id, requestBody) => {
    return api.put(`${Base_url}/${id}`, requestBody);
};

export const deleteCategory = (id) => {
    return api.delete(`${Base_url}/${id}`);
};