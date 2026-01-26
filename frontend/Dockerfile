# ===== 多阶段构建：依赖安装阶段 =====
FROM node:20-alpine AS deps

WORKDIR /app

# 仅复制依赖文件，利用 Docker 缓存
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --only=production=false

# ===== 多阶段构建：构建阶段 =====
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY frontend .

# 设置生产环境变量
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# 构建生产版本
RUN npm run build

# ===== 多阶段构建：生产镜像（Nginx 托管静态文件）=====
FROM nginx:alpine AS production

# 复制自定义 Nginx 配置
COPY nginx/conf.d/app.conf /etc/nginx/conf.d/default.conf

# 从 builder 阶段复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
