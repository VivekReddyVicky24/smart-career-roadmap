import { authApi } from './auth';

export const roadmapApi = {
  async generate(userData) {
    const token = authApi.getToken();

    const res = await fetch('/api/roadmaps/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(userData)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Generation failed: ${data.error}`);
    }

    return data;
  },

  async get(id) {
    const res = await fetch(`/api/roadmaps/${id}`);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Roadmap not found`);
    }

    return data;
  },

  async update(id, log) {
    const token = authApi.getToken();

    const res = await fetch(`/api/roadmaps/${id}/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(log)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Update failed`);
    }

    return data;
  }
};
