
import axios from "axios";

const API_URL = "https://smartrailtracker.onrender.com/api/pnr";

export const getPNRStatus = (pnr) => {
    return axios.get(`${API_URL}/${pnr}`);
};
