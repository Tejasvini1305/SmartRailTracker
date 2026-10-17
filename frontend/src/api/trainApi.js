import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const getTrains = () => {
    return axios.get(`${API_URL}/trains`);
};

export const getTrainByNumber = (trainNo) => {
    return axios.get(`${API_URL}/trains/${trainNo}`);
};