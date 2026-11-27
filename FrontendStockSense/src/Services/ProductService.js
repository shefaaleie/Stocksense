import api from "./api";

const Base_url = "/product";

export const getAllProducts = () => {
    return api.get(`${Base_url}/getAll`);
};

export const createProduct = (reqBody) => {
    return api.post(`${Base_url}/create`, reqBody);
};

export const getProduct = (id) => {
    return api.get(`${Base_url}/${id}`);
};

export const updateProduct = (id, reqBody) => {
    return api.put(`${Base_url}/updateProduct/${id}`, reqBody);
};

export const deleteProduct = (id) => {
    return api.delete(`${Base_url}/${id}`);
};