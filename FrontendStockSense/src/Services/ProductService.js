import axios from "axios"

const Base_url = "http://localhost:8080/api/product"

export const getAllProducts = () => {
    return axios.get(`${Base_url}/getAll`)
}

export const createProduct = (reqBody) => {
    return axios.post(`${Base_url}/create`, reqBody)
}

export const getProduct = (id) => {
    return axios.get(`${Base_url}/${id}`)
}

export const updateProduct = (id, reqBody) => {
    return axios.put(`${Base_url}/updateProduct/${id}`, reqBody)
}

export const deleteProduct = (id) => {
    return axios.delete(`${Base_url}/${id}`)
}