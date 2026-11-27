import api from "./api";

const Base_url = "/analytics";

export const getSalesSummary = (from, to) => {
    return api.get(`${Base_url}/summary`, {
        params: {
            from,
            to
        }
    });
};

export const getDailySalesSummary = (from, to) => {
    return api.get(`${Base_url}/daily`, {
        params: {
            from,
            to
        }
    });
};