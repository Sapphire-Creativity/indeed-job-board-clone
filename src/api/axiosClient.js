import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://jsearch.p.rapidapi.com",
  headers: {
    "X-RapidAPI-Key": "542a3df944mshcb9f964036115e7p165937jsn850ac69853d3",
    "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
  },
});
export default axiosClient;
