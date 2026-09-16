import axios from "axios"

const Base_url='http://localhost:8080/api/category';

export const getCategories = () => {
  return axios.get(`${Base_url}/getAll`);
}


