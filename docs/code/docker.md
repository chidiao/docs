# Docker

根据 `docker-compose.yml` 配置启动或更新，实则安装环境

```sh
docker compose up -d
```

## 基础命令

### 查看容器

```sh
docker ps
docker ps -a
```

### 进入容器

```sh
docker exec -it docker-name mysql -u root -p
```

