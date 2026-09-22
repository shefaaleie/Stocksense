import axios from "axios"

const Base_url = "http://localhost:8080/api/stock"

export const createStock = (reqBody) => {
   return axios.post(`${Base_url}/create`, reqBody)
};

export const getAllTransactions = () => {
   return axios.get(`${Base_url}/getAll`)
};