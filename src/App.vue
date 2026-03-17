<template>
  <div class="app">
    <nav class="navbar">
      <div class="nav-brand">
        <span class="brand-icon">👶</span>
        <span class="brand-text">解彦帅的成长记录</span>
      </div>
      <ul class="nav-links">
        <li>
          <router-link to="/" exact-active-class="active">🏠 首页</router-link>
        </li>
        <li>
          <router-link to="/timeline" exact-active-class="active">📅 成长时间线</router-link>
        </li>
        <li>
          <router-link to="/gallery" exact-active-class="active">📷 照片墙</router-link>
        </li>
        <li>
          <router-link to="/diary" exact-active-class="active">📖 成长日记</router-link>
        </li>
      </ul>
    </nav>

    <main class="main-content">
      <router-view></router-view>
    </main>

    <footer class="footer">
      <p>🌱 用心记录每一个成长瞬间 | 解彦帅</p>
    </footer>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Nunito', 'Microsoft YaHei', sans-serif;
  background: linear-gradient(135deg, #fdfbf7 0%, #f5f0e8 100%);
  min-height: 100vh;
  color: #4a4a4a;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  font-size: 2rem;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.brand-text {
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 1.5rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 1.5rem;
}

.nav-links a {
  color: rgba(255,255,255,0.9);
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  transition: all 0.3s ease;
  font-weight: 600;
}

.nav-links a:hover {
  background: rgba(255,255,255,0.2);
  transform: translateY(-2px);
}

.nav-links a.active {
  background: white;
  color: #667eea;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.footer {
  background: #4a5568;
  color: white;
  text-align: center;
  padding: 1.5rem;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }

  .nav-links {
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .nav-links a {
    padding: 0.4rem 0.8rem;
    font-size: 0.9rem;
  }

  .main-content {
    padding: 1rem;
  }
}
</style>
