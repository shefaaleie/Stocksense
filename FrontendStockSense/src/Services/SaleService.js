import axios from "axios";

const BASE_URL = "http://localhost:8080/api/sales";

export const createSale = (requestBody) => {
    return axios.post(`${BASE_URL}/create`, requestBody);
};

export const getAllSales = (page, size) => {
    return axios.get(`${BASE_URL}/getAll`, {
        params: {
            page,
            size
        }
    });
};

export const getSaleById = (id) => {
    return axios.get(`${BASE_URL}/${id}`);
};

export const getProductWiseSales = (from, to) => {
    return axios.get(`${BASE_URL}/analysis/product-wise`, {
        params: {
            from,
            to
        }
    });
};