import axios from "axios"

const Base_url = "http://localhost:8080/api/analytics";
export const getSalesSummary = (from, to) => {
    return axios.get(`${Base_url}/summary`, {


        params: {
            from, to
        }
    });
};

export const getDailySalesSummary = (from, to) => {
    return axios.get(`${Base_url}/daily`, {
        params: {
            from,
            to
        }
    });
};