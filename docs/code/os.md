# 系统

### PE

[微PE工具箱](https://www.wepe.com.cn/)

### MSDN

[msdn](https://msdn.itellyou.cn/)

| 镜像                                                         | 发布时间   | 备注 |
| ------------------------------------------------------------ | ---------- | ---- |
| Windows 11 Enterprise LTSC 2024 (x64) - DVD (Chinese-Simplified) | 2024-10-01 |      |

### 快速分区

#### DiskGenius

分区表类型：

- MBR：老式分区表，搭配 Legacy BIOS，引导存在 MBR 扇区；适合老设备
- GPT：现代分区表，搭配 UEFI，引导存在 ESP 分区；推荐

分区选项：

| 选项              | GPT         | 备注                                         |
| ----------------- | ----------- | -------------------------------------------- |
| 重建主引导记录    | 默认        | 不可操作，兼容                               |
| 保留现有 ESP 分区 | 不勾选/默认 | 快速分区，会抹除所有分区，所以勾不勾选都一样 |
| 创建新 ESP 分区   | 勾选        | 引导存储分区，UEFI 引导必需                  |
| 创建 MSR 分区     | 勾选        | win 保留分区，win 系统盘需要这个             |

配套：BIOS 启动模式改成 UEFI，不要 Legacy。

### 激活工具

[HEU_KMS_Activator](https://github.com/zbezj/HEU_KMS_Activator)

### 运行库

[vcredist](https://github.com/abbodi1406/vcredist)
