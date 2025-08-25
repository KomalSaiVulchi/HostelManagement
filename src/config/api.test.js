// API Configuration Test
// This file helps verify that the API configuration is working correctly

import { apiConfig, buildApiUrl } from './api.js';

// Test the configuration
console.log('🔧 Testing API Configuration...');
console.log('================================');

console.log('Base URL:', apiConfig.baseURL);
console.log('Environment Variable VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL);

console.log('\n📋 Available Endpoints:');
Object.entries(apiConfig.endpoints).forEach(([name, endpoint]) => {
  console.log(`${name}: ${buildApiUrl(endpoint)}`);
});

console.log('\n🔗 Sample API URLs:');
console.log('Login:', buildApiUrl(apiConfig.endpoints.login));
console.log('Users with search:', buildApiUrl(apiConfig.endpoints.users, 'search=test&limit=10'));
console.log('Available rooms:', buildApiUrl(apiConfig.endpoints.rooms, 'available=true'));
console.log('My allocation:', buildApiUrl(apiConfig.endpoints.myAllocation));

console.log('\n✅ API Configuration Test Complete');

export const testApiConfig = () => {
  return {
    baseUrl: apiConfig.baseURL,
    isProduction: apiConfig.baseURL.includes('vercel.app'),
    isDevelopment: apiConfig.baseURL.includes('localhost'),
    endpoints: Object.keys(apiConfig.endpoints).length
  };
};
