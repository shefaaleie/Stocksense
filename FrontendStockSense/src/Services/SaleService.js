import axios from "axios";

const BASE_URL = "http://localhost:8080/api/sales";

export const createSale = (requestBody) => {
    return axios.post(`${BASE_URL}/create`, requestBody);
};