import api from "./api";

const Base_url = "/stock";

export const createStock = (reqBody) => {
    return api.post(`${Base_url}/create`, reqBody);
};

export const getAllTransactions = () => {
    return api.get(`${Base_url}/getAll`);
};