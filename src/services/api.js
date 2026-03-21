const API_URL = import.meta.env.VITE_API_URL || '';

class ApiService {
  async request(url, options = {}) {
    const endpoint = url.replace('/api/', '');
    const staticFile = endpoint.split('/')[0]; // milestones, diaries, etc.
    
    try {
      // 尝试 API
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(`${API_URL}${url}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        signal: controller.signal,
        mode: 'cors'
      });
      
      clearTimeout(timeout);
      
      if (response.ok) {
        return response.json();
      }
      throw new Error(`API Error: ${response.status}`);
    } catch (apiError) {
      console.warn('API failed, using static JSON:', apiError.message);
      
      // API 失败，使用静态 JSON
      const staticResponse = await fetch(`/data/${staticFile}.json`);
      if (staticResponse.ok) {
        return staticResponse.json();
      }
      throw new Error('Both API and static data failed');
    }
  }

  // Milestones
  async getMilestones() {
    return this.request('/api/milestones');
  }

  async addMilestone(data) {
    return this.request('/api/milestones', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async deleteMilestone(id) {
    return this.request(`/api/milestones/${id}`, {
      method: 'DELETE',
    });
  }

  // Diaries
  async getDiaries() {
    return this.request('/api/diaries');
  }

  async addDiary(data) {
    return this.request('/api/diaries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async likeDiary(id) {
    return this.request(`/api/diaries/${id}/like`, {
      method: 'PUT',
    });
  }

  async deleteDiary(id) {
    return this.request(`/api/diaries/${id}`, {
      method: 'DELETE',
    });
  }

  // Photos
  async getPhotos() {
    return this.request('/api/photos');
  }

  async addPhoto(formData) {
    const response = await fetch(`${API_URL}/api/photos`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    return response.json();
  }

  async deletePhoto(id) {
    return this.request(`/api/photos/${id}`, {
      method: 'DELETE',
    });
  }

  // Categories
  async getCategories() {
    return this.request('/api/categories');
  }

  // Health check
  async healthCheck() {
    try {
      return await this.request('/api/health');
    } catch (e) {
      return { status: 'offline' };
    }
  }
}

export const api = new ApiService();
export default api;
