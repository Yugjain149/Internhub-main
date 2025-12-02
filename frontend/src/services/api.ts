const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

type RequestOptions = RequestInit & { query?: Record<string, string | number | undefined> };

function buildUrl(path: string, query?: Record<string, string | number | undefined>) {
  const url = `${API_BASE}${path}`;
  if (query) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined) params.set(k, String(v));
    });
    const queryString = params.toString();
    return queryString ? `${url}?${queryString}` : url;
  }
  return url;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function apiFetch<T = any>(path: string, options: RequestOptions = {}) {
  const { query, ...init } = options;
  const url = buildUrl(path, query);

  // Get token from localStorage or sessionStorage
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  
  // Debug logging
  console.log('🔑 API Fetch:', {
    path,
    hasToken: !!token,
    tokenPreview: token ? `${token.substring(0, 20)}...` : 'none',
  });
  
  // Build headers
  const headers: Record<string, string> = {};
  
  // Only set Content-Type if body is not FormData
  if (!(init.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  
  // Add authorization header if token exists
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...init,
    headers: {
      ...headers,
      ...(init.headers as Record<string, string>),
    },
    credentials: 'include',
  } as RequestInit);

  console.log('📡 API Response:', {
    url,
    status: res.status,
    statusText: res.statusText,
    ok: res.ok,
  });

  if (!res.ok) {
    const text = await res.text();
    let errorMessage = text || res.statusText;
    
    console.error('❌ API Error Response:', {
      status: res.status,
      statusText: res.statusText,
      url: res.url,
      text,
    });
    
    // Handle specific error cases
    if (res.status === 404) {
      errorMessage = 'Route not found';
    } else if (res.status === 401) {
      errorMessage = 'Unauthorized - Please login again';
    } else if (res.status === 500) {
      errorMessage = 'Server error - Please try again later';
    }
    
    // Try to parse JSON error
    try {
      const errorJson = JSON.parse(text);
      errorMessage = errorJson.message || errorMessage;
    } catch {
      // Not JSON, use text as is
    }
    
    throw new Error(errorMessage);
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const jsonResponse = await res.json();
    
    // If the response has a standard structure with success, message, and data fields,
    // extract and return the data field
    if (jsonResponse && typeof jsonResponse === 'object' && 'success' in jsonResponse && 'data' in jsonResponse) {
      return jsonResponse.data as T;
    }
    
    return jsonResponse as T;
  }

  return (await res.text()) as unknown as T;
}

export default { apiFetch };

// Export convenience methods that mimic axios interface
const api = {
  get: <T = any>(path: string, options?: RequestOptions) => 
    apiFetch<T>(path, { ...options, method: 'GET' }),
  
  post: <T = any>(path: string, data?: any, options?: RequestOptions) => {
    const body = data instanceof FormData ? data : (data ? JSON.stringify(data) : undefined);
    return apiFetch<T>(path, { 
      ...options, 
      method: 'POST', 
      body 
    });
  },
  
  put: <T = any>(path: string, data?: any, options?: RequestOptions) => {
    const body = data instanceof FormData ? data : (data ? JSON.stringify(data) : undefined);
    return apiFetch<T>(path, { 
      ...options, 
      method: 'PUT', 
      body 
    });
  },
  
  delete: <T = any>(path: string, options?: RequestOptions) => 
    apiFetch<T>(path, { ...options, method: 'DELETE' }),
  
  patch: <T = any>(path: string, data?: any, options?: RequestOptions) => {
    const body = data instanceof FormData ? data : (data ? JSON.stringify(data) : undefined);
    return apiFetch<T>(path, { 
      ...options, 
      method: 'PATCH', 
      body 
    });
  }
};

export { api };
