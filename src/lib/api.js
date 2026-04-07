const API_BASE = '/api';

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    return response.json();
  }

  return response.text();
}

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers ?? {});
  const config = {
    method: options.method ?? 'GET',
    credentials: 'include',
    headers,
  };

  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(`${API_BASE}${path}`, config);
  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new Error(payload?.error ?? 'Request failed.');
  }

  return payload;
}

export const authApi = {
  getSession: () => apiRequest('/auth/session'),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  loginWithGoogle: (credential) =>
    apiRequest('/auth/google', {
      method: 'POST',
      body: { credential },
    }),
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  logout: () => apiRequest('/auth/logout', { method: 'POST' }),
};

export const profileApi = {
  getProfile: () => apiRequest('/profile'),
  toggleModule: (moduleId) =>
    apiRequest('/profile/modules', {
      method: 'POST',
      body: { moduleId },
    }),
  createTutorial: (payload) => apiRequest('/tutorials', { method: 'POST', body: payload }),
};

export const forumApi = {
  getThreads: ({ search = '', sort = 'relevance' } = {}) =>
    apiRequest(`/forum/threads?search=${encodeURIComponent(search)}&sort=${encodeURIComponent(sort)}`),
  createThread: (payload) => apiRequest('/forum/threads', { method: 'POST', body: payload }),
};

export const siteApi = {
  getStats: () => apiRequest('/stats'),
  getHealth: () => apiRequest('/health'),
};
