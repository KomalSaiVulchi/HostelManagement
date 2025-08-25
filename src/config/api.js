const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001';

export const apiConfig = {
  baseURL: API_BASE_URL,
  endpoints: {
    // Auth endpoints
    login: '/api/auth/login',
    register: '/api/auth/register',
    me: '/api/auth/me',
    
    // User endpoints
    users: '/api/users',
    
    // Room endpoints
    rooms: '/api/rooms',
    
    // Allocation endpoints
    allocations: '/api/allocations',
    myAllocation: '/api/allocations/my-allocation'
  }
};

// Helper function to build full API URLs
export const buildApiUrl = (endpoint, params = '') => {
  const baseUrl = apiConfig.baseURL;
  const fullUrl = `${baseUrl}${endpoint}${params ? `?${params}` : ''}`;
  return fullUrl;
};
