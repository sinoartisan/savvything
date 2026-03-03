# 项目部署文档

## 项目概述

- **技术栈**: React + Vite + TypeScript
- **包管理器**: pnpm
- **运行端口**: 5000
- **构建产物**: dist 目录

## 环境要求

- Node.js >= 18
- pnpm >= 8
- Git

## 快速开始

### 1. 环境准备

```bash
# 检查 Node.js 版本
node -v

# 安装 pnpm（如果未安装）
npm install -g pnpm

# 验证 pnpm
pnpm -v
```

### 2. 安装依赖

```bash
pnpm install
```

### 3. 启动开发服务器

```bash
# 方式一：使用 npm script
pnpm dev

# 方式二：直接使用脚本
bash ./scripts/dev.sh
```

访问地址: http://localhost:5000

## 构建与部署

### 开发环境

```bash
# 安装依赖（首次运行或依赖变更时）
pnpm install

# 启动开发服务器（支持热更新）
pnpm dev
```

### 生产环境构建

```bash
# 构建生产版本
pnpm build
```

构建完成后，在项目根目录会生成 `dist` 目录，包含所有静态资源。

### 生产环境预览

```bash
# 预览生产构建结果
pnpm start
```

访问地址: http://localhost:5000

## 项目配置说明

### .coze 配置文件

项目使用 `.coze` 文件管理构建和运行配置：

```toml
[project]
requires = ["nodejs-24"]

[dev]
build = ["bash", "./scripts/prepare.sh"]  # 安装依赖
run = ["bash", "./scripts/dev.sh"]        # 启动开发服务器（端口 5000）
deps = ["git"]

[deploy]
build = ["bash", "./scripts/build.sh"]    # 构建生产版本
run = ["bash", "./scripts/start.sh"]      # 启动生产服务器（端口 5000）
deps = ["git"]
```

### 脚本说明

- `scripts/prepare.sh` - 安装项目依赖
- `scripts/dev.sh` - 启动开发服务器（自动清理 5000 端口）
- `scripts/build.sh` - 构建生产版本
- `scripts/start.sh` - 启动生产预览服务器

## Docker 部署

### 本地 Docker 部署

#### 使用 Docker Compose（推荐用于开发环境）

```bash
# 构建并启动容器
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止容器
docker-compose down
```

访问地址: http://localhost:8080

#### 手动构建 Docker 镜像

```bash
# 构建镜像
docker build -t savvytech-website .

# 运行容器
docker run -p 8080:80 --name savvytech-website -d savvytech-website

# 停止并删除容器
docker stop savvytech-website
docker rm savvytech-website
```

## 云服务器部署（腾讯云）

### 前置要求

1. 已购买腾讯云服务器（CVM）
2. 服务器操作系统：CentOS 7+ / Ubuntu 18.04+
3. 已配置安全组规则，开放 80 端口和 443 端口（如需 HTTPS）
4. 服务器内存至少 512MB，推荐 1GB 以上

### 部署步骤

#### 1. 安装 Docker 和 Docker Compose

**Ubuntu/Debian:**

```bash
# 更新软件包
sudo apt-get update

# 安装 Docker
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun

# 启动 Docker 服务
sudo systemctl start docker
sudo systemctl enable docker

# 安装 Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 验证安装
docker --version
docker-compose --version
```

**CentOS/RHEL:**

```bash
# 更新软件包
sudo yum update -y

# 安装 Docker
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun

# 启动 Docker 服务
sudo systemctl start docker
sudo systemctl enable docker

# 安装 Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 验证安装
docker --version
docker-compose --version
```

#### 2. 配置国内镜像加速器（可选，推荐）

```bash
# 创建 Docker 配置目录
sudo mkdir -p /etc/docker

# 配置镜像加速器
sudo tee /etc/docker/daemon.json <<-'EOF'
{
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://hub-mirror.c.163.com"
  ]
}
EOF

# 重启 Docker 服务
sudo systemctl daemon-reload
sudo systemctl restart docker
```

#### 3. 上传代码到服务器

```bash
# 在本地打包代码
tar -czf project.tar.gz --exclude=node_modules --exclude=.git --exclude=dist .

# 上传到服务器（替换为你的服务器 IP）
scp project.tar.gz root@your-server-ip:/root/

# 在服务器上解压
ssh root@your-server-ip
cd /root
tar -xzf project.tar.gz
cd project-directory
```

#### 4. 使用部署脚本一键部署

```bash
# 给脚本添加执行权限
chmod +x deploy.sh

# 执行部署脚本
./deploy.sh
```

部署脚本会自动执行以下操作：
1. 清理旧容器和镜像
2. 构建新的 Docker 镜像
3. 启动容器
4. 执行健康检查
5. 显示部署状态

#### 5. 手动部署（可选）

如果需要手动部署：

```bash
# 构建镜像
docker-compose -f docker-compose.production.yml build

# 启动容器
docker-compose -f docker-compose.production.yml up -d

# 查看日志
docker-compose -f docker-compose.production.yml logs -f
```

#### 6. 验证部署

```bash
# 查看容器状态
docker-compose -f docker-compose.production.yml ps

# 检查健康状态
curl http://localhost/health

# 浏览器访问
# http://your-server-ip
```

### 配置 HTTPS（SSL 证书）

#### 使用 Let's Encrypt 免费证书

```bash
# 安装 Certbot
# Ubuntu/Debian
sudo apt-get install certbot python3-certbot-nginx

# CentOS/RHEL
sudo yum install certbot python3-certbot-nginx

# 申请证书（替换为你的域名）
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 证书会自动配置到 Nginx
```

#### 使用腾讯云 SSL 证书

1. 在腾讯云控制台申请或购买 SSL 证书
2. 下载 Nginx 格式的证书文件
3. 创建证书目录：`sudo mkdir -p /etc/nginx/ssl`
4. 上传证书文件到服务器：
   ```bash
   sudo cp your-domain.crt /etc/nginx/ssl/
   sudo cp your-domain.key /etc/nginx/ssl/
   ```
5. 修改 nginx.conf 配置 SSL

### 常用运维命令

```bash
# 查看容器日志
docker-compose -f docker-compose.production.yml logs -f

# 重启服务
docker-compose -f docker-compose.production.yml restart

# 停止服务
docker-compose -f docker-compose.production.yml down

# 更新代码后重新部署
git pull
./deploy.sh

# 查看资源使用情况
docker stats

# 进入容器内部
docker-compose -f docker-compose.production.yml exec web sh

# 清理未使用的镜像和容器
docker system prune -a
```

### 监控和日志

```bash
# 查看实时日志
docker-compose -f docker-compose.production.yml logs -f --tail=100

# 查看最近 200 行日志
docker-compose -f docker-compose.production.yml logs --tail=200

# 查看容器资源使用
docker stats savvytech-website
```

### 性能优化建议

1. **启用 Gzip 压缩**：已在 nginx.conf 中配置
2. **静态资源缓存**：已在 nginx.conf 中配置
3. **使用 CDN**：将静态资源托管到 CDN
4. **数据库优化**：如果使用数据库，考虑使用 Redis 缓存
5. **负载均衡**：高并发场景下使用 Nginx 负载均衡

### 备份策略

```bash
# 备份构建产物
docker run --rm -v $(pwd)/backup:/backup alpine tar czf /backup/backup-$(date +%Y%m%d).tar.gz /usr/share/nginx/html

# 定时备份（添加到 crontab）
# 每天凌晨 2 点备份
0 2 * * * /path/to/backup-script.sh
```

## 常见问题

### 云服务器部署相关

#### 1. 容器启动失败

**问题**: docker-compose up 后容器立即退出

**解决方案**:
```bash
# 查看容器日志
docker-compose -f docker-compose.production.yml logs

# 检查端口占用
ss -lntp | grep 80

# 重新构建镜像
docker-compose -f docker-compose.production.yml build --no-cache
```

#### 2. 无法访问网站

**问题**: 浏览器无法访问 http://your-server-ip

**解决方案**:
- 检查腾讯云安全组是否开放 80 端口
- 检查防火墙设置：
  ```bash
  # CentOS/RHEL
  sudo firewall-cmd --permanent --add-port=80/tcp
  sudo firewall-cmd --reload

  # Ubuntu (UFW)
  sudo ufw allow 80/tcp
  sudo ufw reload
  ```
- 检查容器是否正常运行：
  ```bash
  docker-compose -f docker-compose.production.yml ps
  ```

#### 3. 健康检查失败

**问题**: 部署脚本提示健康检查失败

**解决方案**:
```bash
# 手动检查健康端点
curl http://localhost/health

# 查看容器日志
docker-compose -f docker-compose.production.yml logs -f

# 检查 nginx 配置
docker-compose -f docker-compose.production.yml exec web nginx -t
```

#### 4. 内存不足

**问题**: 服务器内存不足导致容器崩溃

**解决方案**:
- 增加 swap 空间：
  ```bash
  sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  ```
- 修改 docker-compose.production.yml 降低资源限制
- 升级服务器配置

#### 5. 构建镜像失败

**问题**: docker build 过程中失败

**解决方案**:
```bash
# 清理 Docker 缓存
docker system prune -a

# 使用国内镜像加速器（参考上文配置）

# 检查网络连接
ping docker.io
```

### 本地开发问题

### 端口被占用

开发服务器默认占用 5000 端口，如果端口被占用：

```bash
# 查看端口占用
ss -lntp | grep 5000

# 结束占用进程（使用 dev.sh 脚本会自动处理）
# 或者手动结束进程
kill -9 <PID>
```

### 依赖安装失败

```bash
# 清除 pnpm 缓存
pnpm store prune

# 重新安装依赖
pnpm install
```

### 类型检查

```bash
# 运行类型检查
pnpm ts-check
```

### 构建失败

1. 检查 Node.js 版本是否符合要求
2. 清理 node_modules 并重新安装：
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

## 目录结构

```
.
├── .coze                         # 项目配置文件
├── .dockerignore                 # Docker 忽略规则
├── .gitignore                    # Git 忽略规则
├── Dockerfile                    # Docker 构建配置
├── docker-compose.yml            # Docker Compose 配置（开发环境）
├── docker-compose.production.yml # Docker Compose 配置（生产环境）
├── deploy.sh                     # 云服务器部署脚本
├── index.html                    # HTML 入口文件
├── nginx.conf                    # Nginx 配置
├── package.json                  # 项目依赖配置
├── pnpm-lock.yaml                # pnpm 锁文件
├── README.md                     # 项目文档
├── scripts/                      # 构建和运行脚本
│   ├── build.sh                 # 构建脚本
│   ├── dev.sh                   # 开发脚本
│   ├── prepare.sh               # 依赖安装脚本
│   └── start.sh                 # 生产启动脚本
├── src/                          # 源代码目录
│   ├── assets/                  # 静态资源
│   ├── components/              # React 组件
│   ├── App.tsx                  # 根组件
│   └── main.tsx                 # 应用入口
├── tailwind.config.js            # Tailwind CSS 配置
├── tsconfig.json                 # TypeScript 配置
└── vite.config.ts                # Vite 配置
```
---

© 2025 北京悟匠科技有限公司