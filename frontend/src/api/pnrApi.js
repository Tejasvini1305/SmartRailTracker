import axios from "axios";

const API_URL = "http://localhost:5000/api/pnr";

export const getPNRStatus = (pnr) => {
    return axios.get(`${API_URL}/${pnr}`);
};