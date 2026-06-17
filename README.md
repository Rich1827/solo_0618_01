# React 可复制项目模板

这是一个基于 Vite + React 的基础模板。它适合当作“母版项目”：以后创建新的 React Web 程序时，复制这个文件夹，再安装依赖即可。

这个模板已按你的当前环境配置：

```text
Node.js >= 16.16.0
npm >= 8.13.0
Vite 4.5.14
React 18.2.0
```

## 目录结构

```text
react-copy-template/
  index.html              # 浏览器入口 HTML
  package.json            # 项目依赖和运行命令
  vite.config.js          # Vite 配置
  .env.example            # 环境变量示例
  .npmrc                  # 项目级 npm 下载源配置
  src/
    main.jsx              # React 挂载入口
    App.jsx               # 示例页面组件
    styles.css            # 全局样式
```

## 第一次运行模板

进入模板目录：

```powershell
cd D:\CodexFiles\react-copy-template
```

安装依赖：

```powershell
npm install
```

如果 `npm install` 一直卡住，先按 `Ctrl + C` 停止，然后重新运行：

```powershell
npm install
```

这个模板已经内置项目级 `.npmrc`：

```text
registry=https://registry.npmmirror.com/
```

它只影响这个项目，不会修改你电脑上的全局 npm 配置。

启动开发服务器：

```powershell
npm run dev
```

终端会显示类似下面的地址：

```text
http://localhost:5173/
```

用浏览器打开这个地址即可看到页面。

## 用它创建一个新项目

假设你想创建一个新项目，名字叫 `my-react-app`：

```powershell
Copy-Item -Recurse D:\CodexFiles\react-copy-template D:\CodexFiles\my-react-app
cd D:\CodexFiles\my-react-app
npm install
npm run dev
```

然后打开终端显示的本地地址。

## 创建新项目后建议修改

打开 `package.json`，把项目名改成你的新项目名：

```json
{
  "name": "my-react-app"
}
```

打开 `index.html`，把页面标题改成你的项目名：

```html
<title>My React App</title>
```

然后主要编辑这些文件：

```text
src/App.jsx
src/styles.css
```

## package.json 里的命令

```json
{
  "scripts": {
    "dev": "vite --host 0.0.0.0",
    "build": "vite build",
    "preview": "vite preview --host 0.0.0.0"
  }
}
```

常用命令：

```powershell
npm run dev      # 开发时运行
npm run build    # 打包生产版本
npm run preview  # 本地预览打包后的版本
```

## 依赖说明

`dependencies` 是网页运行时需要的依赖：

```json
"axios": "1.6.8",
"react": "18.2.0",
"react-dom": "18.2.0",
"react-router-dom": "6.22.3"
```

`react` 用来写组件、状态和页面逻辑。

`react-dom` 用来把 React 组件渲染到浏览器页面里。

`react-router-dom` 用来做前端路由，例如 `/home`、`/login`。

`axios` 用来请求后端接口。

`devDependencies` 是开发和打包时使用的工具：

```json
"vite": "4.5.14",
"@vitejs/plugin-react": "4.2.1"
```

`vite` 负责开发服务器和项目打包。

`@vitejs/plugin-react` 让 Vite 正确处理 React 代码。

这里使用 Vite 4 而不是 Vite 5，是为了兼容 Node.js 16。

## 不要复制 node_modules

这个模板故意不包含 `node_modules`。

推荐方式是复制模板文件夹，然后在新项目里执行：

```powershell
npm install
```

这样 npm 会根据 `package.json` 自动安装依赖。直接复制 `node_modules` 容易出现路径、版本和系统兼容问题。

## 添加常用功能

安装路由：

```powershell
npm install react-router-dom
```

安装请求库：

```powershell
npm install axios
```

安装 UI 组件库，例如 Ant Design：

```powershell
npm install antd
```

安装后，对应依赖会写入 `package.json`，以后复制这个项目时也能复用这些依赖配置。

## 环境变量

复制 `.env.example` 为 `.env`：

```powershell
Copy-Item .env.example .env
```

在 `.env` 里配置：

```text
VITE_API_BASE_URL=http://localhost:3000
```

在 React 代码里读取：

```js
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
```

Vite 要求前端环境变量以 `VITE_` 开头。
