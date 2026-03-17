<template>
  <div class="home">
    <!-- 欢迎区域 -->
    <section class="hero">
      <div class="hero-content">
        <div class="avatar-section">
          <div class="avatar-container">
            <div class="avatar">👶</div>
            <div class="avatar-ring"></div>
          </div>
        </div>
        <div class="hero-text">
          <h1 class="name">解彦帅</h1>
          <p class="subtitle">欢迎来到我的成长小天地 🌈</p>
          <div class="stats">
            <div class="stat-card">
              <span class="stat-number">{{ age.days }}</span>
              <span class="stat-label">来到这个世界</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 快速导航 -->
    <section class="quick-nav">
      <h2 class="section-title">✨ 探索我的成长</h2>
      <div class="nav-cards">
        <router-link to="/timeline" class="nav-card">
          <div class="card-icon">🎯</div>
          <h3>里程碑</h3>
          <p>记录每一个重要时刻</p>
          <span class="card-badge">{{ milestones.length }} 个里程碑</span>
        </router-link>

        <router-link to="/gallery" class="nav-card">
          <div class="card-icon">📸</div>
          <h3>照片墙</h3>
          <p>珍藏美好瞬间</p>
          <span class="card-badge">{{ photos.length }} 张照片</span>
        </router-link>

        <router-link to="/diary" class="nav-card">
          <div class="card-icon">📔</div>
          <h3>成长日记</h3>
          <p>记录生活的点滴</p>
          <span class="card-badge">{{ diaries.length }} 篇日记</span>
        </router-link>
      </div>
    </section>

    <!-- 最新动态 -->
    <section class="latest">
      <h2 class="section-title">🌟 最新动态</h2>
      <div class="latest-content">
        <div v-if="latestMilestone" class="latest-item">
          <div class="item-icon">🎉</div>
          <div class="item-content">
            <h4>{{ latestMilestone.title }}</h4>
            <p>{{ latestMilestone.description }}</p>
            <span class="item-date">{{ latestMilestone.date }}</span>
          </div>
        </div>

        <div v-if="latestDiary" class="latest-item">
          <div class="item-icon">📝</div>
          <div class="item-content">
            <h4>{{ latestDiary.title }}</h4>
            <p>{{ latestDiary.content.substring(0, 50) }}...</p>
            <span class="item-date">{{ latestDiary.date }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// 示例数据 - 可以替换为真实数据
const milestones = ref([
  { id: 1, title: '第一次微笑', date: '2024-03-20', description: '宝宝第一次对妈妈露出甜甜的笑容' },
  { id: 2, title: '第一次翻身', date: '2024-05-15', description: '彦帅自己翻身成功了！' },
  { id: 3, title: '长出第一颗牙', date: '2024-07-10', description: '小牙齿冒出来了，好可爱' },
])

const photos = ref([
  { id: 1, url: '/baby1.jpg', caption: '出生第一天' },
  { id: 2, url: '/baby2.jpg', caption: '满月照' },
  { id: 3, url: '/baby3.jpg', caption: '百天纪念' },
])

const diaries = ref([
  { id: 1, title: '出生日记', date: '2024-03-16', content: '今天，我们的小天使来到了这个世界...' },
  { id: 2, title: '满月感言', date: '2024-04-16', content: '彦帅满月啦，这一个月我们见证了他的成长...' },
])

const age = computed(() => {
  // 示例：从2024年3月16日开始计算
  const birthDate = new Date('2024-03-16')
  const now = new Date()
  const diffTime = now - birthDate
  const days = Math.floor(diffTime / (1000 * 60 * 60 * 24))
  return { days }
})

const latestMilestone = computed(() => milestones.value[0])
const latestDiary = computed(() => diaries.value[0])
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  border-radius: 24px;
  padding: 3rem 2rem;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);
  border-radius: 50%;
}

.hero-content {
  display: flex;
  align-items: center;
  gap: 3rem;
  position: relative;
  z-index: 1;
}

.avatar-section {
  flex-shrink: 0;
}

.avatar-container {
  position: relative;
  width: 150px;
  height: 150px;
}

.avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  box-shadow: 0 10px 40px rgba(102, 126, 234, 0.4);
  position: relative;
  z-index: 2;
}

.avatar-ring {
  position: absolute;
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;
  border: 3px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.7; }
}

.hero-text {
  flex: 1;
}

.name {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 3rem;
  color: #764ba2;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
}

.subtitle {
  font-size: 1.3rem;
  color: #666;
  margin-bottom: 1.5rem;
}

.stats {
  display: flex;
  gap: 1.5rem;
}

.stat-card {
  background: white;
  padding: 1.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #667eea;
}

.stat-label {
  color: #666;
  font-size: 0.9rem;
}

.section-title {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 1.8rem;
  color: #4a4a4a;
  margin-bottom: 1.5rem;
  text-align: center;
}

.quick-nav {
  margin-bottom: 3rem;
}

.nav-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.nav-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.nav-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}

.nav-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
}

.card-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.nav-card h3 {
  font-size: 1.3rem;
  color: #4a4a4a;
  margin-bottom: 0.5rem;
}

.nav-card p {
  color: #888;
  font-size: 0.95rem;
}

.card-badge {
  display: inline-block;
  margin-top: 1rem;
  background: #f0f0f0;
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
  color: #667eea;
}

.latest {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}

.latest-content {
  display: grid;
  gap: 1rem;
}

.latest-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.latest-item:hover {
  background: #f0f0f0;
  transform: translateX(5px);
}

.item-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.item-content {
  flex: 1;
}

.item-content h4 {
  color: #4a4a4a;
  margin-bottom: 0.3rem;
}

.item-content p {
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
}

.item-date {
  color: #667eea;
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    text-align: center;
  }

  .name {
    font-size: 2rem;
  }

  .avatar {
    width: 120px;
    height: 120px;
    font-size: 4rem;
  }

  .avatar-container {
    width: 120px;
    height: 120px;
  }

  .nav-cards {
    grid-template-columns: 1fr;
  }
}
</style>
