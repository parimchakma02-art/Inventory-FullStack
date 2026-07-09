import axios from 'axios';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
const baseURL = rawBaseUrl.replace(/\/api\/v1\/?$/, '');

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

function getErrorMessage(error) {
  const responseData = error?.response?.data;
  const serverMessage = responseData?.message || responseData?.error || responseData?.errors?.[0];
  if (serverMessage) return serverMessage;
  if (error?.code === 'ECONNABORTED') return 'Request timed out. Please try again.';
  if (error?.message === 'Network Error') return 'Network error. Please check your connection.';
  return 'Something went wrong. Please try again.';
}

function getErrorDetails(error) {
  return {
    status: error?.response?.status || 0,
    message: getErrorMessage(error),
    data: error?.response?.data || null,
    code: error?.code || null,
    isNetworkError: !error?.response,
  };
}

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.metadata = { startTime: Date.now() };

  if (import.meta.env.DEV) {
    console.group(`[API REQUEST] ${config.method?.toUpperCase()} ${config.url}`);
    console.info('Payload:', config.data || null);
    console.info('Headers:', config.headers);
    console.groupEnd();
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    const duration = Date.now() - response.config.metadata?.startTime;
    if (import.meta.env.DEV) {
      console.group(`[API RESPONSE] ${response.config.method?.toUpperCase()} ${response.config.url}`);
      console.info('Status:', response.status);
      console.info('Time:', `${duration}ms`);
      console.info('Response:', response.data);
      console.groupEnd();
    }
    return response;
  },
  (error) => {
    const details = getErrorDetails(error);
    const url = error?.config?.url || 'unknown';
    const method = error?.config?.method?.toUpperCase() || 'UNKNOWN';

    if (import.meta.env.DEV) {
      console.group(`[API ERROR] ${method} ${url}`);
      console.warn('Status:', details.status);
      console.error('Message:', details.message);
      console.error('Details:', details.data);
      console.groupEnd();
    }

    if (details.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }

    return Promise.reject({
      ...error,
      __parsedError: details,
      message: details.message,
      status: details.status,
      data: details.data,
      isNetworkError: details.isNetworkError,
    });
  },
);

export function getErrorMessageFromApi(error) {
  return error?.__parsedError?.message || error?.message || 'Something went wrong';
}
