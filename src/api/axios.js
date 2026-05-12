import axios from "axios";
const api=axios.create({
    baseURL:"https://mock-backend-hintro.vercel.app",
})

export default api;