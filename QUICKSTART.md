# 🚀 快速启动指南

## 最简单的方式（推荐）

### Windows 用户

直接运行启动脚本：

```powershell
.\start.ps1
```

脚本会自动：
1. ✅ 检查 Docker、Node.js、Python 是否安装
2. 🐳 使用 Docker Compose 启动数据库和后端
3. 📦 安装前端依赖（如果未安装）
4. 🎨 启动前端开发服务器

### Linux/Mac 用户

```bash
chmod +x start.sh
./start.sh
```

## 手动启动（分步骤）

### 第一步：启动数据库和后端

**使用 Docker（推荐）：**
```bash
docker compose up -d --build
```

**或本地启动：**
1. 确保 PostgreSQL 已安装并运行
2. 创建数据库：
   ```sql
   CREATE DATABASE personal_blog;
   CREATE USER blog WITH PASSWORD 'blog';
   GRANT ALL PRIVILEGES ON DATABASE personal_blog TO blog;
   ```
3. 启动后端：
   ```bash
   cd backend
   python -m venv .venv
   .\.venv\Scripts\activate  # Windows
   # 或 source .venv/bin/activate  # Linux/Mac
   pip install -r requirements.txt
   copy env.example .env  # Windows
   # 或 cp env.example .env  # Linux/Mac
   uvicorn app.main:app --reload
   ```

### 第二步：启动前端

```bash
cd frontend
npm install
npm run dev
```

## 访问地址

- 🌐 **前端**: http://localhost:5173
- 🔧 **后端 API**: http://localhost:8000
- 📚 **API 文档**: http://localhost:8000/docs
- ❤️ **健康检查**: http://localhost:8000/health

## 验证服务

1. 打开浏览器访问 `http://localhost:8000/health`，应该看到 `{"status": "ok"}`
2. 访问 `http://localhost:8000/docs` 查看 API 文档
3. 访问 `http://localhost:5173` 查看博客首页

## 停止服务

### Docker 方式
```bash
docker compose down
```

### 本地方式
- 后端：在运行 `uvicorn` 的终端按 `Ctrl+C`
- 前端：在运行 `npm run dev` 的终端按 `Ctrl+C`

## 常见问题

**Q: 端口被占用怎么办？**
A: 修改 `docker-compose.yml` 中的端口映射，或停止占用端口的程序。

**Q: 前端无法连接后端？**
A: 检查 `frontend/.env` 中的 `VITE_API_BASE_URL` 是否正确。

**Q: 数据库连接失败？**
A: 确认 PostgreSQL 正在运行，检查 `backend/.env` 中的 `DATABASE_URL`。

## 下一步

查看 [README.md](./README.md) 了解更多详细信息。

