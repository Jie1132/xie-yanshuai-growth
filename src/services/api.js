const API_URL = import.meta.env.VITE_API_URL || '';
const USE_STATIC_DATA = import.meta.env.VITE_USE_STATIC_DATA === 'true' || !API_URL;

class ApiService {
  // 尝试从 API 获取，失败则使用静态 JSON
  async fetchWithFallback(endpoint, staticFile) {
    // 如果有 API 地址，先尝试 API
    if (API_URL && !USE_STATIC_DATA) {
      try {
        const response = await fetch(`${API_URL}${endpoint}`, {
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(5000) // 5秒超时
        });
        if (response.ok) {
          return response.json();
        }
      } catch (e) {
        console.warn('API failed, using static data:', e.message);
      }
    }
    
    // 使用静态 JSON
    const response = await fetch(`/data/${staticFile}.json`);
    if (!response.ok) {
      throw new Error(`Failed to load ${staticFile}.json`);
    }
    return response.json();
  }

  // Milestones
  async getMilestones() {
    return this.fetchWithFallback('/api/milestones', 'milestones');
  }

  async addMilestone(data) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: addMilestone not supported');
      return { id: Date.now(), ...data };
    }
    const response = await fetch(`${API_URL}/api/milestones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async deleteMilestone(id) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: deleteMilestone not supported');
      return { success: true };
    }
    const response = await fetch(`${API_URL}/api/milestones/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  }

  // Diaries
  async getDiaries() {
    return this.fetchWithFallback('/api/diaries', 'diaries');
  }

  async addDiary(data) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: addDiary not supported');
      return { id: Date.now(), ...data, likes: 0 };
    }
    const response = await fetch(`${API_URL}/api/diaries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async likeDiary(id) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: likeDiary not supported');
      return { likes: 1 };
    }
    const response = await fetch(`${API_URL}/api/diaries/${id}/like`, {
      method: 'PUT',
    });
    return response.json();
  }

  async deleteDiary(id) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: deleteDiary not supported');
      return { success: true };
    }
    const response = await fetch(`${API_URL}/api/diaries/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  }

  // Photos
  async getPhotos() {
    return this.fetchWithFallback('/api/photos', 'photos');
  }

  async addPhoto(formData) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: addPhoto not supported');
      return { id: Date.now() };
    }
    const response = await fetch(`${API_URL}/api/photos`, {
      method: 'POST',
      body: formData,
    });
    return response.json();
  }

  async deletePhoto(id) {
    if (USE_STATIC_DATA) {
      console.warn('Static mode: deletePhoto not supported');
      return { success: true };
    }
    const response = await fetch(`${API_URL}/api/photos/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  }

  // Categories
  async getCategories() {
    return this.fetchWithFallback('/api/categories', 'categories');
  }

  // Health check
  async healthCheck() {
    if (USE_STATIC_DATA) {
      return { status: 'static' };
    }
    try {
      const response = await fetch(`${API_URL}/api/health`, {
        signal: AbortSignal.timeout(3000)
      });
      return response.json();
    } catch (e) {
      return { status: 'offline' };
    }
  }
}

export const api = new ApiService();
export default api;
