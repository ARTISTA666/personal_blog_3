# Personal Blog 快速启动脚本 (PowerShell)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Personal Blog 项目启动脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查 Docker 是否安装
$dockerInstalled = Get-Command docker -ErrorAction SilentlyContinue
if (-not $dockerInstalled) {
    Write-Host "❌ 未检测到 Docker，请先安装 Docker Desktop" -ForegroundColor Red
    Write-Host "   下载地址: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Docker 已安装" -ForegroundColor Green
Write-Host ""

# 检查 Node.js 是否安装
$nodeInstalled = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeInstalled) {
    Write-Host "❌ 未检测到 Node.js，请先安装 Node.js" -ForegroundColor Red
    Write-Host "   下载地址: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Node.js 已安装 (版本: $(node --version))" -ForegroundColor Green
Write-Host ""

# 检查 Python 是否安装
$pythonInstalled = Get-Command python -ErrorAction SilentlyContinue
if (-not $pythonInstalled) {
    Write-Host "⚠️  未检测到 Python，将仅使用 Docker 启动后端" -ForegroundColor Yellow
    $useDocker = $true
} else {
    Write-Host "✅ Python 已安装 (版本: $(python --version))" -ForegroundColor Green
    Write-Host ""
    Write-Host "请选择启动方式:" -ForegroundColor Cyan
    Write-Host "  1. Docker Compose (推荐 - 启动数据库和后端)" -ForegroundColor White
    Write-Host "  2. 本地开发模式 (需要手动配置数据库)" -ForegroundColor White
    Write-Host ""
    $choice = Read-Host "请输入选项 (1 或 2)"
    
    if ($choice -eq "2") {
        $useDocker = $false
    } else {
        $useDocker = $true
    }
}

Write-Host ""

if ($useDocker) {
    Write-Host "🚀 使用 Docker Compose 启动服务..." -ForegroundColor Cyan
    Write-Host ""
    
    # 启动数据库和后端
    Write-Host "📦 启动数据库和后端容器..." -ForegroundColor Yellow
    docker compose up -d --build
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Docker Compose 启动失败" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "✅ 数据库和后端已启动" -ForegroundColor Green
    Write-Host "   后端 API: http://localhost:8000" -ForegroundColor White
    Write-Host "   API 文档: http://localhost:8000/docs" -ForegroundColor White
    Write-Host ""
    
    # 等待后端启动
    Write-Host "⏳ 等待后端服务就绪..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
    
    # 检查后端健康状态
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing -TimeoutSec 5
        if ($response.StatusCode -eq 200) {
            Write-Host "✅ 后端服务运行正常" -ForegroundColor Green
        }
    } catch {
        Write-Host "⚠️  后端服务可能还在启动中，请稍后访问 http://localhost:8000/health 检查" -ForegroundColor Yellow
    }
    
} else {
    Write-Host "📝 本地开发模式启动指南:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. 确保 PostgreSQL 已启动并创建数据库" -ForegroundColor White
    Write-Host "2. 配置 backend/.env 文件" -ForegroundColor White
    Write-Host "3. 在 backend 目录运行: uvicorn app.main:app --reload" -ForegroundColor White
    Write-Host ""
}

# 启动前端
Write-Host "🎨 启动前端开发服务器..." -ForegroundColor Cyan
Write-Host ""

# 检查前端依赖是否已安装
if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "📦 安装前端依赖..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ 前端依赖安装失败" -ForegroundColor Red
        exit 1
    }
    Set-Location ..
    Write-Host "✅ 前端依赖安装完成" -ForegroundColor Green
    Write-Host ""
}

# 检查前端环境变量
if (-not (Test-Path "frontend/.env")) {
    Write-Host "📝 创建前端环境变量文件..." -ForegroundColor Yellow
    Copy-Item "frontend/env.example" "frontend/.env"
    Write-Host "✅ 已创建 frontend/.env，请根据需要修改" -ForegroundColor Green
    Write-Host ""
}

Write-Host "🚀 启动前端开发服务器..." -ForegroundColor Cyan
Write-Host "   前端地址: http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "按 Ctrl+C 停止服务" -ForegroundColor Yellow
Write-Host ""

# 在新窗口中启动前端
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  服务启动完成！" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📌 访问地址:" -ForegroundColor Cyan
Write-Host "   前端: http://localhost:5173" -ForegroundColor White
Write-Host "   后端: http://localhost:8000" -ForegroundColor White
Write-Host "   API 文档: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""

