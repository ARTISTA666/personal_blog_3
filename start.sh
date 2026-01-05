#!/bin/bash
# Personal Blog 快速启动脚本 (Bash)

echo "========================================"
echo "  Personal Blog 项目启动脚本"
echo "========================================"
echo ""

# 检查 Docker 是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ 未检测到 Docker，请先安装 Docker"
    echo "   安装命令: https://docs.docker.com/get-docker/"
    exit 1
fi

echo "✅ Docker 已安装"
echo ""

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 未检测到 Node.js，请先安装 Node.js"
    echo "   下载地址: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js 已安装 (版本: $(node --version))"
echo ""

# 检查 Python 是否安装
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    echo "⚠️  未检测到 Python，将仅使用 Docker 启动后端"
    USE_DOCKER=true
else
    PYTHON_CMD=$(command -v python3 || command -v python)
    echo "✅ Python 已安装 (版本: $($PYTHON_CMD --version))"
    echo ""
    echo "请选择启动方式:"
    echo "  1. Docker Compose (推荐 - 启动数据库和后端)"
    echo "  2. 本地开发模式 (需要手动配置数据库)"
    echo ""
    read -p "请输入选项 (1 或 2): " choice
    
    if [ "$choice" = "2" ]; then
        USE_DOCKER=false
    else
        USE_DOCKER=true
    fi
fi

echo ""

if [ "$USE_DOCKER" = true ]; then
    echo "🚀 使用 Docker Compose 启动服务..."
    echo ""
    
    # 启动数据库和后端
    echo "📦 启动数据库和后端容器..."
    docker compose up -d --build
    
    if [ $? -ne 0 ]; then
        echo "❌ Docker Compose 启动失败"
        exit 1
    fi
    
    echo "✅ 数据库和后端已启动"
    echo "   后端 API: http://localhost:8000"
    echo "   API 文档: http://localhost:8000/docs"
    echo ""
    
    # 等待后端启动
    echo "⏳ 等待后端服务就绪..."
    sleep 5
    
    # 检查后端健康状态
    if curl -f http://localhost:8000/health > /dev/null 2>&1; then
        echo "✅ 后端服务运行正常"
    else
        echo "⚠️  后端服务可能还在启动中，请稍后访问 http://localhost:8000/health 检查"
    fi
    
else
    echo "📝 本地开发模式启动指南:"
    echo ""
    echo "1. 确保 PostgreSQL 已启动并创建数据库"
    echo "2. 配置 backend/.env 文件"
    echo "3. 在 backend 目录运行: uvicorn app.main:app --reload"
    echo ""
fi

# 启动前端
echo "🎨 启动前端开发服务器..."
echo ""

# 检查前端依赖是否已安装
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 安装前端依赖..."
    cd frontend
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 前端依赖安装失败"
        exit 1
    fi
    cd ..
    echo "✅ 前端依赖安装完成"
    echo ""
fi

# 检查前端环境变量
if [ ! -f "frontend/.env" ]; then
    echo "📝 创建前端环境变量文件..."
    cp frontend/env.example frontend/.env
    echo "✅ 已创建 frontend/.env，请根据需要修改"
    echo ""
fi

echo "🚀 启动前端开发服务器..."
echo "   前端地址: http://localhost:5173"
echo ""
echo "按 Ctrl+C 停止服务"
echo ""

# 启动前端（前台运行）
cd frontend
npm run dev

