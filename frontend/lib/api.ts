const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
}

async function handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 401) {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('jwt_token');
            // Allow caller to decide what to do on 401 or redirect directly:
            // window.location.href = '/test'; 
        }
        throw new ApiError(401, 'Unauthorized');
    }

    if (!response.ok) {
        const text = await response.text();
        throw new ApiError(response.status, text || 'An error occurred fetching the API.');
    }

    const text = await response.text();
    return text ? JSON.parse(text) : {} as T;
}

export async function fetchWithAuth<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('jwt_token') : null;
    
    const headers = new Headers(options.headers);
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }
    
    if (options.body && typeof options.body === 'string' && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    const config: RequestInit = {
        ...options,
        headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);
    return handleResponse<T>(response);
}

export const api = {
    get: <T>(endpoint: string, options?: RequestInit) => fetchWithAuth<T>(endpoint, { ...options, method: 'GET' }),
    post: <T>(endpoint: string, body: any, options?: RequestInit) => fetchWithAuth<T>(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) }),
    put: <T>(endpoint: string, body: any, options?: RequestInit) => fetchWithAuth<T>(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) }),
    delete: <T>(endpoint: string, options?: RequestInit) => fetchWithAuth<T>(endpoint, { ...options, method: 'DELETE' }),
};
