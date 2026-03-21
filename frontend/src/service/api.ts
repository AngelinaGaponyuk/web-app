import axios, { AxiosRequestHeaders } from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:9999/api'
});

// Helper to get auth headers
export const getAuthHeaders = (): AxiosRequestHeaders | undefined => {
    const token = Cookies.get('token');
    if (token) {
        return { Authorization: `Bearer ${token}` } as AxiosRequestHeaders;
    }
    return undefined;
};

// Applications
export const fetchUserApplications = (userId: number): Promise<any[]> => {
    return api.get(`/applications/user/${userId}`, { headers: getAuthHeaders() })
        .then(response => response.data as any[]);
};

export const createApplication = (data: any) => {
    return api.post('/applications', data, { headers: getAuthHeaders() })
        .then(response => response.data);
};

export default api;