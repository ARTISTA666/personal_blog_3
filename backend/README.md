# Backend (FastAPI)

## 快速开始

1. 创建虚拟环境并安装依赖：
   ```bash
   cd backend
   python -m venv .venv
   .\.venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. 复制环境变量样例：
   ```bash
   copy env.example .env
   ```
3. 启动开发服务器：
   ```bash
   uvicorn app.main:app --reload
   ```

## 主要技术

- FastAPI + Pydantic v2
- SQLAlchemy 2 (Async) + asyncpg
- CORS 已为前端开发地址开启

## API 路由

- `GET /health` 健康检查
- `GET /api/posts` 分页获取文章
- `POST /api/posts` 创建文章
- `GET /api/posts/{id}` 获取单篇文章
- `PUT /api/posts/{id}` 更新文章
- `DELETE /api/posts/{id}` 删除文章


