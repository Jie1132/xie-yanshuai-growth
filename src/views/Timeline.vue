<template>
  <div class="timeline">
    <div class="page-header">
      <h1>📅 成长时间线</h1>
      <p>记录解彦帅成长路上的每一个重要时刻</p>
    </div>

    <div class="timeline-container">
      <div v-for="(milestone, index) in milestones" :key="milestone.id" 
           class="timeline-item"
           :class="{ 'left': index % 2 === 0, 'right': index % 2 === 1 }"
           :style="{ animationDelay: index * 0.1 + 's' }">
        <div class="timeline-content">
          <div class="timeline-date">
            <span class="date-day">{{ formatDay(milestone.date) }}</span>
            <span class="date-month">{{ formatMonth(milestone.date) }}</span>
          </div>
          <div class="timeline-card">
            <div class="card-header">
              <span class="milestone-icon">{{ milestone.icon || '🌟' }}</span>
              <h3>{{ milestone.title }}</h3>
            </div>
            <p class="milestone-desc">{{ milestone.description }}</p>
            <div v-if="milestone.image" class="milestone-image">
              <img :src="milestone.image" :alt="milestone.title">
            </div>
            <div class="milestone-meta">
              <span class="age-tag">{{ milestone.age }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 添加里程碑按钮 -->
    <button class="add-btn" @click="showAddModal = true">
      <span>+ 记录新时刻</span>
    </button>

    <!-- 添加弹窗 -->
    <div v-if="showAddModal" class="modal-overlay" @click="showAddModal = false">
      <div class="modal" @click.stop>
        <h3>✨ 添加新里程碑</h3>
        <div class="form-group">
          <label>标题</label>
          <input v-model="newMilestone.title" placeholder="例如：第一次走路">
        </div>
        <div class="form-group">
          <label>日期</label>
          <input type="date" v-model="newMilestone.date">
        </div>
        <div class="form-group">
          <label>描述</label>
          <textarea v-model="newMilestone.description" rows="3" placeholder="描述这个特别的时刻..."></textarea>
        </div>
        <div class="form-group">
          <label>年龄</label>
          <input v-model="newMilestone.age" placeholder="例如：8个月">
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showAddModal = false">取消</button>
          <button class="btn-save" @click="addMilestone">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showAddModal = ref(false)

const newMilestone = ref({
  title: '',
  date: '',
  description: '',
  age: '',
  icon: '🌟'
})

const milestones = ref([
  {
    id: 1,
    title: '欢迎来到这个世界',
    date: '2024-03-16',
    description: '解彦帅出生啦！体重3.5kg，身长50cm，是个健康的小王子',
    age: '出生',
    icon: '👶'
  },
  {
    id: 2,
    title: '第一次微笑',
    date: '2024-04-01',
    description: '今天彦帅对妈妈露出了甜甜的笑容，太治愈了！',
    age: '2周',
    icon: '😊'
  },
  {
    id: 3,
    title: '满月纪念',
    date: '2024-04-16',
    description: '彦帅满月啦！拍了一套超级可爱的满月照',
    age: '1个月',
    icon: '🌕'
  },
  {
    id: 4,
    title: '第一次翻身',
    date: '2024-05-20',
    description: '小家伙自己翻身成功了，好厉害！',
    age: '2个月',
    icon: '🔄'
  },
  {
    id: 5,
    title: '百天庆祝',
    date: '2024-06-24',
    description: '彦帅100天啦！爸爸妈妈为你举办了温馨的百天宴',
    age: '100天',
    icon: '🎂'
  },
  {
    id: 6,
    title: '长出第一颗牙',
    date: '2024-07-15',
    description: '小牙齿冒出来啦，咬人有点疼哦',
    age: '4个月',
    icon: '🦷'
  }
])

const formatDay = (dateStr) => {
  const date = new Date(dateStr)
  return date.getDate()
}

const formatMonth = (dateStr) => {
  const date = new Date(dateStr)
  return (date.getMonth() + 1) + '月'
}

const addMilestone = () => {
  if (!newMilestone.value.title || !newMilestone.value.date) {
    alert('请填写完整信息')
    return
  }
  
  milestones.value.unshift({
    id: Date.now(),
    ...newMilestone.value
  })
  
  newMilestone.value = { title: '', date: '', description: '', age: '', icon: '🌟' }
  showAddModal.value = false
}
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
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

.timeline-container {
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 0;
}

.timeline-container::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(to bottom, #667eea, #764ba2);
  transform: translateX(-50%);
  border-radius: 2px;
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  animation: fadeInUp 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.timeline-item.left .timeline-content {
  flex-direction: row;
}

.timeline-item.right .timeline-content {
  flex-direction: row-reverse;
}

.timeline-content {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
}

.timeline-date {
  width: 80px;
  text-align: center;
  flex-shrink: 0;
}

.date-day {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #667eea;
  line-height: 1;
}

.date-month {
  display: block;
  color: #888;
  font-size: 0.9rem;
}

.timeline-card {
  flex: 1;
  max-width: 400px;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  position: relative;
}

.timeline-card::before {
  content: '';
  position: absolute;
  top: 20px;
  width: 0;
  height: 0;
  border: 10px solid transparent;
}

.timeline-item.left .timeline-card::before {
  right: -20px;
  border-left-color: white;
}

.timeline-item.right .timeline-card::before {
  left: -20px;
  border-right-color: white;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.milestone-icon {
  font-size: 2rem;
}

.card-header h3 {
  font-size: 1.2rem;
  color: #4a4a4a;
}

.milestone-desc {
  color: #666;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.milestone-image {
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 1rem;
}

.milestone-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.milestone-meta {
  display: flex;
  gap: 0.5rem;
}

.age-tag {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
}

.add-btn {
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

.add-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 25px rgba(102, 126, 234, 0.5);
}

/* 弹窗样式 */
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
}

.modal {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal h3 {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
}

.form-group {
  margin-bottom: 1rem;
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
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1.5rem;
}

.btn-cancel,
.btn-save {
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s;
}

.btn-cancel {
  background: #f0f0f0;
  border: none;
  color: #666;
}

.btn-save {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

@media (max-width: 768px) {
  .timeline-container::before {
    left: 30px;
  }

  .timeline-item.left .timeline-content,
  .timeline-item.right .timeline-content {
    flex-direction: row;
    padding-left: 60px;
  }

  .timeline-date {
    width: 60px;
  }

  .timeline-card::before {
    left: -20px !important;
    right: auto !important;
    border-right-color: white !important;
    border-left-color: transparent !important;
  }

  .timeline-card {
    max-width: none;
  }
}
</style>
