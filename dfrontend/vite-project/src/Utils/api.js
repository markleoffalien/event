import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:9000/user', // Pointing to the backend /user route
});

export default api;
