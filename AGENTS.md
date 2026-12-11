# Scroll 本机开发约定

## 本机 Chrome 构建与加载

在 Scroll 仓库根目录执行一次构建和同步。

```bash
npm run build:local-chrome
```

这个命令先构建到移动硬盘，再把同一份产物复制到内置盘。

| 目录 | 用途 |
| --- | --- |
| `/Volumes/DZProjects/personal/scroll/dist` | Vite 构建输出，供开发验证和打包使用 |
| `/Users/zhangweilong/Library/Application Support/Local Chrome Extensions/Scroll` | 本机 Chrome 日常加载目录，移动硬盘未挂载时也可以使用 |

1. **首次加载**。打开 `chrome://extensions/`，开启开发者模式，点「加载已解压的扩展程序」，选择内置盘目录。Chrome 只启用这一份 Scroll。如果列表里还有指向移动硬盘的 Scroll 条目，停用该条目。
2. **以后更新**。再次运行 `npm run build:local-chrome`。成功后，在 Chrome 的内置盘 Scroll 条目上点「重新加载」，然后刷新目标网页。

## 修改后的交付

- 修改影响 Chrome 扩展运行时，交付前执行 `npm run build:local-chrome`，确认构建和内置盘同步都成功。单独执行 `npm run build` 只会更新 `dist`。
- 每次修改 Scroll 后，交付回复都要给出 Chrome 应加载的**完整绝对路径** `/Users/zhangweilong/Library/Application Support/Local Chrome Extensions/Scroll`，并说明本次是否已同步。只改文档时也给出加载路径，说明本次无需构建。
