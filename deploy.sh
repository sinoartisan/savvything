#!/bin/bash
set -Eeuo pipefail

# 腾讯云云服务器部署脚本

echo "=========================================="
echo "悟匠科技网站 - 腾讯云部署脚本"
echo "=========================================="

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查必要的命令
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}错误: 未找到 $1 命令${NC}"
        echo "请先安装 $1"
        exit 1
    fi
}

echo "检查必要的环境..."
check_command "docker"
check_command "docker-compose"

# 清理旧容器
echo "清理旧容器和镜像..."
docker-compose -f docker-compose.production.yml down 2>/dev/null || true
docker system prune -f

# 构建新镜像
echo "构建 Docker 镜像..."
docker-compose -f docker-compose.production.yml build --no-cache

# 启动容器
echo "启动容器..."
docker-compose -f docker-compose.production.yml up -d

# 等待服务启动
echo "等待服务启动..."
sleep 10

# 健康检查
echo "执行健康检查..."
max_retries=5
retry_count=0

while [ $retry_count -lt $max_retries ]; do
    if docker-compose -f docker-compose.production.yml exec -T web wget --quiet --tries=1 --spider http://localhost/health; then
        echo -e "${GREEN}健康检查通过！${NC}"
        break
    else
        retry_count=$((retry_count + 1))
        echo "健康检查失败，重试中... ($retry_count/$max_retries)"
        sleep 5
    fi
done

if [ $retry_count -eq $max_retries ]; then
    echo -e "${RED}健康检查失败，请检查容器日志${NC}"
    docker-compose -f docker-compose.production.yml logs
    exit 1
fi

# 显示部署状态
echo ""
echo "=========================================="
echo -e "${GREEN}部署完成！${NC}"
echo "=========================================="
echo "容器状态:"
docker-compose -f docker-compose.production.yml ps
echo ""
echo "查看日志: docker-compose -f docker-compose.production.yml logs -f"
echo "停止服务: docker-compose -f docker-compose.production.yml down"
echo "重启服务: docker-compose -f docker-compose.production.yml restart"
echo "=========================================="
