const API_URL = 'http://localhost:8000/api/auth';

export const authApi = {
  async login(credentials) {
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Login failed');
    }

    // ✅ STORE TOKEN
    localStorage.setItem('token', data.token);
    return data;
  },

  async register(userData) {
    const res = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Register failed');
    }

    return data;
  },

  logout() {
    localStorage.removeItem('token');
  },

  isLoggedIn() {
    return !!localStorage.getItem('token');
  },

  getToken() {
    return localStorage.getItem('token');
  }
};
