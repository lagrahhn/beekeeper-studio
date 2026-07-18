## 环境准备（一次性）

- **Node**：用 **22.x**（`.nvmrc` 是 `v22.22.0`），不要用 24
- **包管理**：Yarn 1
- 在仓库根目录：

```bash
yarn install
```

Windows 上若缺 Windows SDK，部分可选原生模块会编译失败；常见库一般仍能跑。装完后建议给 Electron 装一次 `better-sqlite3` 预编译包：

```bash
cd node_modules/better-sqlite3
npx prebuild-install --runtime electron --target <electron版本>
```

国内网络可设：

```bash
set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
```

---

## 日常开发（跑起来）

在**项目根目录**：

```bash
yarn bks:dev
```

等价于：`yarn electron:serve`  
流程：先编 ui-kit → 再开 Vite（renderer）+ esbuild（main/utility）→ 拉起 Electron。

只改 UI 组件库时可另开：

```bash
yarn lib:dev
```

---

## 构建 / 打包

在**项目根目录**：

```bash
yarn bks:build
```

等价于：`yarn electron:build`  
流程：编 ui-kit → 编 main/renderer → `electron-builder` 打安装包。

只打 Linux 测试包（CI/本机验证常用）：

```bash
cd apps/studio
yarn run electron:build --linux AppImage
```

Windows 安装包一般会在 `apps/studio/dist_electron`（或 electron-builder 配置的输出目录）里生成。

---

## 常用对照

| 目的 | 命令（根目录） |
|------|----------------|
| 开发热重载 | `yarn bks:dev` |
| 完整打包 | `yarn bks:build` |
| 只编 UI 库 | `yarn lib:build` |
| 单元测试 | `yarn test:unit` |