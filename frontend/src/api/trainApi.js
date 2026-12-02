
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getTrains = () => {
    return axios.get(`${API_URL}/api/trains`);
};

export const getTrainByNumber = (trainNo) => {
    return axios.get(`${API_URL}/api/trains/${trainNo}`);
};
