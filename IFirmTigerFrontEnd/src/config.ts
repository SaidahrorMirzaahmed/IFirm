// Configuration for the application
export const config = {
  // Backend API URL - adjust this based on your environment
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://localhost:7117',
  
  // Expy proxy endpoint (relative to apiBaseUrl)
  expyProxyPath: '/expy-api-proxy',
};

// Helper to get the full Expy proxy URL
export const getExpyProxyUrl = () => {
  return `${config.apiBaseUrl}${config.expyProxyPath}`;
};

