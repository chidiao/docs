# Expo

## 调试

```sh
expo start

# 清理缓存
expo start --dev-client --clear
```

## 构建

### 云打包

开发包：`developmentClient: true`，内置开发工具，这是 `Go` 的升级版，开发调试专用

```sh
eas build --profile development --platform android
```

预览包：

```sh
eas build --profile preview --platform android
```

正式包：

```sh
eas build --profile production --platform android
```
