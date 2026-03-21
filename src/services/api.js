const API_URL = import.meta.env.VITE_API_URL || '';

class ApiService {
  async request(url, options = {}) {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    return response.json();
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
    return this.request('/api/health');
  }
}

export const api = new ApiService();
export default api;
