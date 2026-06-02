import axios from "axios";


const weatherapi = axios.create({
    baseURL: process.env.API_URL,
    headers: {'Content-Type': 'application/json'}
})
export default weatherapi