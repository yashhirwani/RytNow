// Environment configuration for API base URL
const getApiBaseUrl = () => {
  // Check if we're running in a Capacitor app (APK/native)
  if (typeof window !== 'undefined') {
    // Check if Capacitor is available (native app)
    const isCapacitor = !!(window as any).Capacitor;
    const hostname = window.location.hostname;
    
    console.log("Environment check - isCapacitor:", isCapacitor, "hostname:", hostname);
    
    if (isCapacitor || hostname === 'localhost' && window.location.protocol === 'capacitor:') {
      // Running in APK - use your computer's network IP
      const networkIP = '192.168.0.109'; // Your computer's IP address
      const apiUrl = `http://${networkIP}:3000`;
      console.log("APK mode detected, using network IP:", apiUrl);
      return apiUrl;
    } else if (hostname === 'localhost' || hostname === '127.0.0.1') {
      console.log("Web browser localhost mode");
      return 'http://localhost:3000';
    } else {
      // Use the same host as the current window for phone browser access
      const apiUrl = `http://${hostname}:3000`;
      console.log("External browser access:", apiUrl);
      return apiUrl;
    }
  }
  return 'http://localhost:3000';
};

export const API_BASE_URL = getApiBaseUrl();
console.log("API_BASE_URL:", API_BASE_URL);

export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/api/auth/login`,
    signup: `${API_BASE_URL}/api/auth/signup`,
  },
  intents: `${API_BASE_URL}/api/intents`,
  groups: `${API_BASE_URL}/api/groups`,
  userIntents: `${API_BASE_URL}/api/user/intents`,
} as const;