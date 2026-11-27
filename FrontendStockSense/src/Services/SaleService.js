import api from "./api";

const BASE_URL = "/sales";

export const createSale = (requestBody) => {
    return api.post(`${BASE_URL}/create`, requestBody);
};

export const getAllSales = (page, size) => {
    return api.get(`${BASE_URL}/getAll`, {
        params: {
            page,
            size
        }
    });
};

export const getSaleById = (id) => {
    return api.get(`${BASE_URL}/${id}`);
};

export const getProductWiseSales = (from, to) => {
    return api.get(`${BASE_URL}/analysis/product-wise`, {
        params: {
            from,
            to
        }
    });
};