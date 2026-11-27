import api from "./api";

const Base_url = "/dashboard";

export const getDashboard = () => {
    return api.get(Base_url);
};