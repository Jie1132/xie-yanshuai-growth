# 解彦帅的成长记录网站 👶

使用 Vue 3 + Vite + SQLite 搭建的温馨成长记录网站，支持数据持久化存储。

## 功能特点

- 🏠 **首页** - 展示宝宝基本信息和最新动态
- 📅 **成长时间线** - 记录每个重要里程碑，支持添加新时刻
- 📷 **照片墙** - 分类展示珍贵照片，**支持上传真实照片**
- 📖 **成长日记** - 记录生活点滴，支持添加日记

## 技术栈

- **前端**: Vue 3 (Composition API) + Vue Router + Vite
- **后端**: Node.js + Express
- **数据库**: SQLite (better-sqlite3)
- **部署**: Vercel / GitHub Pages + GitHub Actions 自动部署

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式（同时启动前端和后端）

```bash
npm run dev
```

这将同时启动：
- 前端开发服务器: http://localhost:5174
- 后端API服务器: http://localhost:3001

### 仅启动后端

```bash
npm run server
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 生产环境启动

```bash
npm start
```

## 项目结构

```
xie-yanshuai-growth/
├── index.html          # 入口 HTML
├── vite.config.js      # Vite 配置
├── package.json        # 项目配置
├── server/             # 后端API
│   └── index.js        # Express服务器 + SQLite数据库
├── src/
│   ├── main.js         # 入口文件
│   ├── App.vue         # 根组件
│   ├── router.js       # 路由配置
│   ├── services/
│   │   └── api.js      # API服务
│   └── views/          # 页面组件
│       ├── Home.vue    # 首页
│       ├── Timeline.vue # 时间线
│       ├── Gallery.vue # 照片墙
│       └── Diary.vue   # 成长日记
├── data/               # SQLite数据库目录
└── public/uploads/     # 上传的照片存储目录
```

## API 端点

- `GET /api/milestones` - 获取所有里程碑
- `POST /api/milestones` - 添加里程碑
- `GET /api/diaries` - 获取所有日记
- `POST /api/diaries` - 添加日记
- `PUT /api/diaries/:id/like` - 点赞日记
- `GET /api/photos` - 获取所有照片
- `POST /api/photos` - 上传照片
- `GET /api/categories` - 获取照片分类

## 数据持久化

所有数据都存储在 SQLite 数据库中：
- 数据库文件: `data/growth.db`
- 上传的照片: `public/uploads/`

## 自动部署

项目配置了 GitHub Actions 自动部署：
- 推送到 `main` 或 `master` 分支时自动触发部署
- 支持部署到 Vercel 和 GitHub Pages

### 配置 Vercel 部署

在项目设置中添加以下 Secrets：
- `VERCEL_TOKEN` - Vercel Token
- `VERCEL_ORG_ID` - Vercel Organization ID
- `VERCEL_PROJECT_ID` - Vercel Project ID

### 配置 GitHub Pages 部署

GitHub Pages 会自动启用，无需额外配置。

## 环境变量

复制 `.env.example` 为 `.env` 并配置：

```bash
# API URL (开发环境留空，使用代理)
VITE_API_URL=

# 生产环境API URL
# VITE_API_URL=https://your-domain.com

# 服务器端口
PORT=3001
```

## 在线访问

开发服务器运行在: http://localhost:5173

API 服务器运行在: http://localhost:3001

---

🌱 用心记录每一个成长瞬间
