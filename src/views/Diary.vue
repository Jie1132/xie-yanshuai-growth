<template>
  <div class="diary">
    <div class="page-header">
      <h1>📖 成长日记</h1>
      <p>记录每一天的点点滴滴，留住美好回忆</p>
    </div>

    <!-- 日记列表 -->
    <div class="diary-list">
      <article 
        v-for="(entry, index) in diaries" 
        :key="entry.id"
        class="diary-entry"
        :class="{ 'featured': index === 0 }"
        :style="{ animationDelay: index * 0.1 + 's' }"
      >
        <div class="entry-header">
          <div class="entry-date">
            <span class="day">{{ formatDay(entry.date) }}</span>
            <span class="month-year">{{ formatMonthYear(entry.date) }}</span>
          </div>
          <div class="entry-meta">
            <span class="entry-age">{{ entry.age }}</span>
            <span class="entry-mood">{{ entry.mood }}</span>
          </div>
        </div>

        <div class="entry-content">
          <h3 class="entry-title">{{ entry.title }}</h3>
          <p class="entry-text">{{ entry.content }}</p>
          
          <!-- 日记图片 -->
          <div v-if="entry.images && entry.images.length" class="entry-images">
            <div 
              v-for="(img, imgIndex) in entry.images" 
              :key="imgIndex"
              class="image-thumb"
            >
              <span class="thumb-emoji">{{ img }}</span>
            </div>
          </div>
        </div>

        <div class="entry-footer">
          <div class="entry-tags">
            <span v-for="tag in entry.tags" :key="tag" class="tag">#{{ tag }}</span>
          </div>
          <div class="entry-actions">
            <button class="action-btn" @click="likeEntry(entry)">
              <span>{{ entry.liked ? '❤️' : '🤍' }}</span>
              <span>{{ entry.likes }}</span>
            </button>
          </div>
        </div>
      </article>
    </div>

    <!-- 添加日记按钮 -->
    <button class="fab-btn" @click="showAddModal = true">
      <span>+ 写日记</span>
    </button>

    <!-- 添加日记弹窗 -->
    <div v-if="showAddModal" class="modal-overlay" @click="showAddModal = false">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>📝 写一篇新日记</h3>
          <button class="modal-close" @click="showAddModal = false">✕</button>
        </div>

        <div class="modal-body">
          <div class="form-row">
            <div class="form-group">
              <label>日期</label>
              <input type="date" v-model="newEntry.date">
            </div>
            <div class="form-group">
              <label>当时年龄</label>
              <input v-model="newEntry.age" placeholder="例如：6个月">
            </div>
          </div>

          <div class="form-group">
            <label>标题</label>
            <input v-model="newEntry.title" placeholder="给今天起个标题...">
          </div>

          <div class="form-group">
            <label>心情</label>
            <div class="mood-selector">
              <button 
                v-for="mood in moods" 
                :key="mood"
                :class="['mood-btn', { active: newEntry.mood === mood }]"
                @click="newEntry.mood = mood"
              >
                {{ mood }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label>正文</label>
            <textarea 
              v-model="newEntry.content" 
              rows="6" 
              placeholder="记录今天的点点滴滴..."
            ></textarea>
          </div>

          <div class="form-group">
            <label>标签（用逗号分隔）</label>
            <input v-model="tagsInput" placeholder="成长,第一次,开心...">
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn-secondary" @click="showAddModal = false">取消</button>
          <button class="btn-primary" @click="addEntry" :disabled="isSaving">
            <span v-if="isSaving">发布中...</span>
            <span v-else>发布日记</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { api } from '../services/api.js'

const showAddModal = ref(false)
const tagsInput = ref('')
const diaries = ref([])
const isSaving = ref(false)

const moods = ['😊 开心', '😴 困倦', '😢 哭闹', '😋 贪吃', '🤔 好奇', '😆 兴奋']

const newEntry = reactive({
  date: new Date().toISOString().split('T')[0],
  title: '',
  content: '',
  age: '',
  mood: '😊 开心',
  images: [],
  tags: []
})

// 从API加载数据
onMounted(async () => {
  try {
    const data = await api.getDiaries()
    diaries.value = data.map(d => ({ ...d, liked: false }))
  } catch (error) {
    console.error('Failed to load diaries:', error)
  }
})

const formatDay = (dateStr) => {
  return new Date(dateStr).getDate()
}

const formatMonthYear = (dateStr) => {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}月 ${date.getFullYear()}`
}

const likeEntry = async (entry) => {
  try {
    if (entry.liked) {
      entry.likes--
    } else {
      await api.likeDiary(entry.id)
      entry.likes++
    }
    entry.liked = !entry.liked
  } catch (error) {
    console.error('Failed to like diary:', error)
  }
}

const addEntry = async () => {
  if (!newEntry.title || !newEntry.content) {
    alert('请填写标题和内容')
    return
  }

  isSaving.value = true

  try {
    const tags = tagsInput.value.split(/[,，]/).map(t => t.trim()).filter(t => t)

    const data = {
      ...newEntry,
      tags,
      images: []
    }

    const result = await api.addDiary(data)
    
    diaries.value.unshift({
      ...result,
      liked: false
    })

    // 重置表单
    newEntry.title = ''
    newEntry.content = ''
    newEntry.age = ''
    newEntry.mood = '😊 开心'
    tagsInput.value = ''
    showAddModal.value = false
  } catch (error) {
    console.error('Failed to add diary:', error)
    alert('发布失败，请重试')
  } finally {
    isSaving.value = false
  }
}
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #d299c2 0%, #fef9d7 100%);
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

.diary-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.diary-entry {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  animation: fadeIn 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeIn {
  to { opacity: 1; }
}

.diary-entry.featured {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
}

.entry-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: rgba(255,255,255,0.5);
}

.entry-date {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem 1.25rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.day {
  font-size: 2rem;
  font-weight: 700;
  color: #667eea;
  line-height: 1;
}

.month-year {
  font-size: 0.8rem;
  color: #888;
}

.entry-meta {
  display: flex;
  gap: 0.75rem;
}

.entry-age,
.entry-mood {
  padding: 0.5rem 1rem;
  background: white;
  border-radius: 20px;
  font-size: 0.85rem;
}

.entry-age {
  color: #667eea;
  font-weight: 600;
}

.entry-content {
  padding: 1.5rem;
}

.entry-title {
  font-size: 1.3rem;
  color: #4a4a4a;
  margin-bottom: 1rem;
}

.entry-text {
  color: #666;
  line-height: 1.8;
  white-space: pre-wrap;
}

.entry-images {
  display: flex;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.image-thumb {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.3s;
}

.image-thumb:hover {
  transform: scale(1.05);
}

.thumb-emoji {
  font-size: 2rem;
}

.entry-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: rgba(255,255,255,0.3);
  border-top: 1px solid rgba(0,0,0,0.05);
}

.entry-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  color: #667eea;
  font-size: 0.85rem;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-btn:hover {
  background: #f0f0f0;
}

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

/* 弹窗 */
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
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.mood-selector {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.mood-btn {
  padding: 0.5rem 1rem;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.mood-btn.active,
.mood-btn:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.1);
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
  .form-row {
    grid-template-columns: 1fr;
  }

  .entry-header {
    flex-direction: column;
    gap: 1rem;
  }

  .entry-meta {
    width: 100%;
    justify-content: center;
  }
}
</style>
