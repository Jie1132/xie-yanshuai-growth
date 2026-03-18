<template>
  <div class="gallery">
    <div class="page-header">
      <h1>📷 照片墙</h1>
      <p>用照片定格彦帅的每一个美好瞬间</p>
    </div>

    <!-- 相册分类 -->
    <div class="gallery-filters">
      <button 
        v-for="category in categories" 
        :key="category.id"
        :class="['filter-btn', { active: activeCategory === category.id }]"
        @click="activeCategory = category.id"
      >
        <span class="filter-icon">{{ category.icon }}</span>
        {{ category.name }}
      </button>
    </div>

    <!-- 照片网格 -->
    <div class="photo-grid">
      <div 
        v-for="photo in filteredPhotos" 
        :key="photo.id"
        class="photo-card"
        @click="openLightbox(photo)"
      >
        <div class="photo-placeholder">
          <template v-if="photo.filename && photo.filename.startsWith('/uploads/')">
            <img :src="photo.filename" :alt="photo.caption" class="photo-image">
          </template>
          <template v-else>
            <span class="photo-emoji">{{ photo.filename || photo.emoji || '👶' }}</span>
          </template>
        </div>
        <div class="photo-overlay">
          <span class="photo-date">{{ photo.date }}</span>
          <p class="photo-caption">{{ photo.caption }}</p>
        </div>
      </div>
    </div>

    <!-- Lightbox 弹窗 -->
    <div v-if="lightboxPhoto" class="lightbox" @click="closeLightbox">
      <div class="lightbox-content" @click.stop>
        <button class="lightbox-close" @click="closeLightbox">✕</button>
        <div class="lightbox-image">
          <template v-if="lightboxPhoto.filename && lightboxPhoto.filename.startsWith('/uploads/')">
            <img :src="lightboxPhoto.filename" :alt="lightboxPhoto.caption" class="lightbox-img">
          </template>
          <template v-else>
            <span class="lightbox-emoji">{{ lightboxPhoto.filename || lightboxPhoto.emoji || '👶' }}</span>
          </template>
        </div>
        <div class="lightbox-info">
          <h3>{{ lightboxPhoto.caption }}</h3>
          <span class="lightbox-date">📅 {{ lightboxPhoto.date }}</span>
          <p v-if="lightboxPhoto.description" class="lightbox-desc">{{ lightboxPhoto.description }}</p>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="filteredPhotos.length === 0" class="empty-state">
      <span class="empty-icon">📷</span>
      <p>这个分类还没有照片哦~</p>
    </div>

    <!-- 添加照片按钮 -->
    <button class="fab-btn" @click="showAddModal = true">
      <span>+ 添加照片</span>
    </button>

    <!-- 添加照片弹窗 -->
    <div v-if="showAddModal" class="modal-overlay" @click="showAddModal = false">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>📸 添加新照片</h3>
          <button class="modal-close" @click="showAddModal = false">✕</button>
        </div>

        <div class="modal-body">
          <!-- 文件上传 -->
          <div class="form-group">
            <label>选择照片</label>
            <div class="file-upload" @click="$refs.fileInput.click()">
              <input 
                ref="fileInput"
                type="file" 
                accept="image/*" 
                @change="handleFileChange"
                style="display: none"
              >
              <div v-if="!previewUrl" class="upload-placeholder">
                <span class="upload-icon">📁</span>
                <p>点击选择照片</p>
                <small>支持 JPG、PNG、GIF 格式，最大 10MB</small>
              </div>
              <div v-else class="preview-container">
                <img :src="previewUrl" alt="预览" class="preview-image">
                <button class="remove-file" @click.stop="removeFile">✕</button>
              </div>
            </div>
          </div>

          <!-- 或使用表情符号 -->
          <div class="form-group">
            <label>或使用表情符号</label>
            <input 
              v-model="newPhoto.emoji" 
              placeholder="例如：👶 😊 🎂"
              maxlength="2"
              :disabled="selectedFile"
            >
            <small v-if="selectedFile" class="hint">已选择文件，表情符号不可用</small>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>日期</label>
              <input type="date" v-model="newPhoto.date">
            </div>
            <div class="form-group">
              <label>分类</label>
              <select v-model="newPhoto.category">
                <option v-for="cat in categories.filter(c => c.id !== 'all')" :key="cat.id" :value="cat.id">
                  {{ cat.icon }} {{ cat.name }}
                </option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>标题</label>
            <input v-model="newPhoto.caption" placeholder="给照片起个标题...">
          </div>

          <div class="form-group">
            <label>描述</label>
            <textarea v-model="newPhoto.description" rows="3" placeholder="描述一下这张照片的故事..."></textarea>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn-secondary" @click="showAddModal = false">取消</button>
          <button class="btn-primary" @click="addPhoto" :disabled="isUploading">
            <span v-if="isUploading">上传中...</span>
            <span v-else>添加照片</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../services/api.js'

const activeCategory = ref('all')
const lightboxPhoto = ref(null)
const showAddModal = ref(false)
const photos = ref([])
const categories = ref([
  { id: 'all', name: '全部', icon: '📁' },
  { id: 'newborn', name: '新生儿', icon: '👶' },
  { id: 'monthly', name: '满月/百天', icon: '🎂' },
  { id: 'daily', name: '日常', icon: '🏠' },
  { id: 'travel', name: '出游', icon: '🚗' }
])

// 文件上传相关
const fileInput = ref(null)
const selectedFile = ref(null)
const previewUrl = ref(null)
const isUploading = ref(false)

const newPhoto = ref({
  date: new Date().toISOString().split('T')[0],
  caption: '',
  category: 'daily',
  description: '',
  emoji: ''
})

// 从API加载数据
onMounted(async () => {
  try {
    const [photosData, categoriesData] = await Promise.all([
      api.getPhotos(),
      api.getCategories()
    ])
    photos.value = photosData
    if (categoriesData.length > 0) {
      categories.value = [{ id: 'all', name: '全部', icon: '📁' }, ...categoriesData.filter(c => c.id !== 'all')]
    }
  } catch (error) {
    console.error('Failed to load data:', error)
  }
})

const filteredPhotos = computed(() => {
  if (activeCategory.value === 'all') {
    return photos.value
  }
  return photos.value.filter(p => p.category === activeCategory.value)
})

const openLightbox = (photo) => {
  lightboxPhoto.value = photo
}

const closeLightbox = () => {
  lightboxPhoto.value = null
}

const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    selectedFile.value = file
    previewUrl.value = URL.createObjectURL(file)
  }
}

const removeFile = () => {
  selectedFile.value = null
  previewUrl.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const addPhoto = async () => {
  if (!newPhoto.value.caption) {
    alert('请填写标题')
    return
  }

  if (!selectedFile.value && !newPhoto.value.emoji) {
    alert('请选择照片或输入表情符号')
    return
  }

  isUploading.value = true

  try {
    let result

    if (selectedFile.value) {
      // 上传文件
      const formData = new FormData()
      formData.append('photo', selectedFile.value)
      formData.append('caption', newPhoto.value.caption)
      formData.append('date', newPhoto.value.date)
      formData.append('category', newPhoto.value.category)
      formData.append('description', newPhoto.value.description)
      
      result = await api.addPhoto(formData)
    } else {
      // 使用表情符号
      result = await api.addPhoto(new URLSearchParams({
        filename: newPhoto.value.emoji,
        caption: newPhoto.value.caption,
        date: newPhoto.value.date,
        category: newPhoto.value.category,
        description: newPhoto.value.description
      }))
    }

    photos.value.unshift(result)
    
    // 重置表单
    newPhoto.value = {
      date: new Date().toISOString().split('T')[0],
      caption: '',
      category: 'daily',
      description: '',
      emoji: ''
    }
    removeFile()
    showAddModal.value = false
  } catch (error) {
    console.error('Failed to add photo:', error)
    alert('添加照片失败，请重试')
  } finally {
    isUploading.value = false
  }
}
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  border-radius: 20px;
}

.page-header h1 {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 2.2rem;
  color: #4a4a4a;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #666;
}

.gallery-filters {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 2rem;
}

.filter-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 50px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: #667eea;
  transform: translateY(-2px);
}

.filter-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.filter-icon {
  font-size: 1.2rem;
}

.photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.photo-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  aspect-ratio: 4/3;
}

.photo-card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.photo-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.photo-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-emoji {
  font-size: 5rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.photo-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%);
  color: white;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.photo-card:hover .photo-overlay {
  opacity: 1;
}

.photo-date {
  font-size: 0.8rem;
  opacity: 0.8;
}

.photo-caption {
  margin-top: 0.25rem;
  font-weight: 600;
}

/* Lightbox */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
}

.lightbox-content {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  max-width: 800px;
  width: 100%;
  position: relative;
  animation: zoomIn 0.3s ease;
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.lightbox-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(0,0,0,0.5);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  z-index: 10;
  transition: all 0.3s;
}

.lightbox-close:hover {
  background: rgba(0,0,0,0.8);
}

.lightbox-image {
  height: 400px;
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.lightbox-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.lightbox-emoji {
  font-size: 10rem;
}

.lightbox-info {
  padding: 2rem;
}

.lightbox-info h3 {
  font-size: 1.5rem;
  color: #4a4a4a;
  margin-bottom: 0.5rem;
}

.lightbox-date {
  color: #667eea;
  font-size: 0.9rem;
}

.lightbox-desc {
  margin-top: 1rem;
  color: #666;
  line-height: 1.6;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #888;
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

/* FAB Button */
.fab-btn {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  border-radius: 50px;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
  z-index: 10;
}

.fab-btn:hover {
  transform: scale(1.05);
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #f0f0f0;
}

.modal-header h3 {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 1.5rem;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #888;
}

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #4a4a4a;
  font-weight: 600;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.form-group input:disabled {
  background: #f0f0f0;
  cursor: not-allowed;
}

.hint {
  color: #888;
  font-size: 0.85rem;
}

/* File Upload */
.file-upload {
  border: 2px dashed #e0e0e0;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.file-upload:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

.upload-placeholder {
  color: #888;
}

.upload-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 0.5rem;
}

.preview-container {
  position: relative;
  display: inline-block;
}

.preview-image {
  max-height: 200px;
  max-width: 100%;
  border-radius: 8px;
}

.remove-file {
  position: absolute;
  top: -10px;
  right: -10px;
  background: #ff4444;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1rem;
}

.modal-footer {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding: 1rem 1.5rem;
  border-top: 1px solid #f0f0f0;
}

.btn-secondary,
.btn-primary {
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s;
}

.btn-secondary {
  background: #f0f0f0;
  border: none;
  color: #666;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .photo-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .lightbox {
    padding: 1rem;
  }

  .lightbox-image {
    height: 300px;
  }

  .lightbox-emoji {
    font-size: 6rem;
  }

  .gallery-filters {
    gap: 0.5rem;
  }

  .filter-btn {
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
