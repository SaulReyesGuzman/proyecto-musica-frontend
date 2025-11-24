import axios from 'axios';

// Creamos una conexión base
const api = axios.create({
  baseURL: 'http://localhost/api', // La dirección de tu Laravel
  headers: {
    'Accept': 'application/json',
  },
  withCredentials: true, // Importante para cookies/sesiones
});

// Interceptor: Si ya tenemos un Token guardado, lo enviamos automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // Buscamos el token en la "caja fuerte" del navegador
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;