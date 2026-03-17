# 解彦帅的成长记录网站 👶

使用 Vue 3 + Vite 搭建的温馨成长记录网站。

## 功能特点

- 🏠 **首页** - 展示宝宝基本信息和最新动态
- 📅 **成长时间线** - 记录每个重要里程碑
- 📷 **照片墙** - 分类展示珍贵照片
- 📖 **成长日记** - 记录生活点滴，支持添加日记

## 技术栈

- Vue 3 (Composition API)
- Vue Router
- Vite
- CSS3 (动画、渐变、响应式设计)

## 开始使用

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 项目结构

```
xie-yanshuai-growth/
├── index.html          # 入口 HTML
├── vite.config.js      # Vite 配置
├── package.json        # 项目配置
├── src/
│   ├── main.js         # 入口文件
│   ├── App.vue         # 根组件
│   ├── router.js       # 路由配置
│   └── views/          # 页面组件
│       ├── Home.vue    # 首页
│       ├── Timeline.vue # 时间线
│       ├── Gallery.vue # 照片墙
│       └── Diary.vue   # 成长日记
```

## 如何自定义

1. **修改宝宝信息** - 编辑 `src/views/Home.vue` 中的名字和出生日期
2. **添加里程碑** - 在 `src/views/Timeline.vue` 中添加数据
3. **上传照片** - 在 `src/views/Gallery.vue` 中添加照片
4. **写日记** - 直接在网页上点击"写日记"按钮添加

## 在线访问

开发服务器运行在: http://localhost:5173

---

🌱 用心记录每一个成长瞬间
