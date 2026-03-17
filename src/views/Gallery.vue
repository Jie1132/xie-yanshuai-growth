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
          <span class="photo-emoji">{{ photo.emoji || '👶' }}</span>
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
          <span class="lightbox-emoji">{{ lightboxPhoto.emoji || '👶' }}</span>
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
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeCategory = ref('all')
const lightboxPhoto = ref(null)

const categories = ref([
  { id: 'all', name: '全部', icon: '📁' },
  { id: 'newborn', name: '新生儿', icon: '👶' },
  { id: 'monthly', name: '满月/百天', icon: '🎂' },
  { id: 'daily', name: '日常', icon: '🏠' },
  { id: 'travel', name: '出游', icon: '🚗' }
])

const photos = ref([
  {
    id: 1,
    emoji: '👶',
    caption: '出生第一天',
    date: '2024-03-16',
    category: 'newborn',
    description: '小小的你，来到这个世界，一切都那么新鲜'
  },
  {
    id: 2,
    emoji: '😴',
    caption: '熟睡的小天使',
    date: '2024-03-20',
    category: 'newborn',
    description: '睡着的样子太可爱了'
  },
  {
    id: 3,
    emoji: '🌕',
    caption: '满月纪念',
    date: '2024-04-16',
    category: 'monthly',
    description: '一个月啦，越来越可爱了'
  },
  {
    id: 4,
    emoji: '😊',
    caption: '第一次微笑',
    date: '2024-04-01',
    category: 'daily',
    description: '对妈妈露出甜甜的笑容'
  },
  {
    id: 5,
    emoji: '🎂',
    caption: '百天宴',
    date: '2024-06-24',
    category: 'monthly',
    description: '100天啦，大家都来祝福'
  },
  {
    id: 6,
    emoji: '🏖️',
    caption: '第一次看海',
    date: '2024-08-15',
    category: 'travel',
    description: '夏天的海边，你第一次看到大海'
  },
  {
    id: 7,
    emoji: '🍼',
    caption: '认真喝奶',
    date: '2024-05-10',
    category: 'daily',
    description: '每次喝奶都特别认真'
  },
  {
    id: 8,
    emoji: '🎁',
    caption: '收到第一个玩具',
    date: '2024-04-20',
    category: 'daily',
    description: '奶奶送的小熊，你很喜欢'
  }
])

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
}
</style>
