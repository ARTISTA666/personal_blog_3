# ===== 多阶段构建：依赖安装阶段 =====
FROM python:3.12-slim AS builder

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

# 安装依赖到虚拟环境
RUN python -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

COPY backend/requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

# ===== 多阶段构建：生产镜像 =====
FROM python:3.12-slim AS production

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/opt/venv/bin:$PATH"

# 从 builder 阶段复制虚拟环境（剔除开发依赖和缓存）
COPY --from=builder /opt/venv /opt/venv

# 仅复制应用代码
COPY backend/app /app/app

# 创建非 root 用户运行应用
RUN adduser --disabled-password --gecos "" appuser && \
    chown -R appuser:appuser /app
USER appuser

EXPOSE 8000

# 使用 gunicorn + uvicorn workers 生产部署
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

