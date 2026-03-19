#!/bin/bash

# 部署脚本 - 解彦帅成长记录网站

echo "🚀 开始部署..."

# 安装依赖
echo "📦 安装依赖..."
npm install

# 构建前端
echo "🔨 构建前端..."
npm run build

# 创建必要目录
mkdir -p data public/uploads

echo "✅ 构建完成！"
echo ""
echo "启动方式："
echo "  开发模式: npm run dev"
echo "  生产模式: npm start"
echo ""
echo "访问地址："
echo "  前端: http://localhost:5174"
echo "  API:  http://localhost:3001"
