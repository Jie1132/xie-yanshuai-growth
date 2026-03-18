# 部署指南

## 已完成的功能

✅ **SQLite数据库持久化**
- 后端API服务 (`server/index.js`)
- better-sqlite3 数据库
- 数据自动保存到 `data/growth.db`

✅ **照片墙上传功能**
- 支持上传真实照片文件
- 照片存储在 `public/uploads/`
- 支持表情符号作为占位符

✅ **GitHub Actions自动部署**
- 配置文件: `.github/workflows/deploy.yml`
- 支持 Vercel 和 GitHub Pages

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（前后端同时启动）
npm run dev
```

访问:
- 前端: http://localhost:5174
- API: http://localhost:3001

## 部署选项

### 选项1: Vercel (推荐)

1. 在 [Vercel](https://vercel.com) 导入项目
2. 添加环境变量:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
3. 每次推送到main分支会自动部署

### 选项2: GitHub Pages

1. 在仓库设置中启用 GitHub Pages
2. 选择 Source: GitHub Actions
3. 推送代码后会自动部署

### 选项3: 手动部署到自有服务器

```bash
# 构建
npm run build

# 启动生产服务器
npm start
```

## 数据库说明

- 数据库文件: `data/growth.db`
- 上传的照片: `public/uploads/`
- 生产环境请定期备份这两个目录

## API端点

- `GET /api/milestones` - 里程碑列表
- `POST /api/milestones` - 添加里程碑
- `GET /api/diaries` - 日记列表
- `POST /api/diaries` - 添加日记
- `GET /api/photos` - 照片列表
- `POST /api/photos` - 上传照片
- `GET /api/categories` - 分类列表
