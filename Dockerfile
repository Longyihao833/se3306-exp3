# 腾讯云 CloudBase 云托管 / 通用 Node 容器部署
# 多阶段构建：builder 负责装依赖并构建，runner 只保留运行所需文件

# ---------- 阶段 1：构建 ----------
FROM node:22-alpine AS builder
WORKDIR /app

# 用 corepack 启用项目声明的 pnpm 版本（package.json 的 packageManager）
RUN corepack enable && corepack prepare pnpm@12.9.1 --activate

# 先只复制依赖清单，利用 Docker 缓存层
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# 复制其余源码并构建
COPY . .
RUN pnpm build

# ---------- 阶段 2：运行 ----------
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts

# 云托管需要在容器外访问，监听 0.0.0.0:3000
EXPOSE 3000

CMD ["node", "node_modules/next/dist/bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
