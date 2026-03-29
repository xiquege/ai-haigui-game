# AI 海龟汤游戏 - 部署指南

## 项目结构

```
ai-haigui-game/
├── src/                 # 前端 React 应用
├── server/              # 后端 Express 服务
└── vercel.json         # Vercel 配置文件
```

## 部署架构

- **前端**: Vercel (静态部署)
- **后端**: Railway (Node.js 服务)
- **AI模型**: MiniMax-M2.5 (通过 Railway 后端调用)

---

## 步骤 1: 部署后端到 Railway

### 1.1 创建 Railway 项目

1. 访问 [Railway](https://railway.app) 并登录
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择 `ai-haigui-game` 仓库
4. Railway 会自动检测到 Node.js 项目

### 1.2 配置环境变量

在 Railway 项目的 "Variables" 中添加以下环境变量：

```env
PORT=3001
MINIMAX_API_KEY=your_api_key_here
MINIMAX_API_URL=https://api.scnet.cn/api/llm/v1
AI_MODEL=MiniMax-M2.5
```

**重要**: 将 `your_api_key_here` 替换为你从 MiniMax 获得的真实 API Key。

### 1.3 获取后端 URL

部署完成后，Railway 会提供一个 URL，格式类似：
```
https://turtle-soup-server-xxx.up.railway.app
```

**重要**: 复制这个 URL，后面配置前端时会用到。

---

## 步骤 2: 部署前端到 Vercel

### 2.1 创建 Vercel 项目

1. 访问 [Vercel](https://vercel.com) 并登录
2. 点击 "Add New" → "Project"
3. 导入 `ai-haigui-game` 仓库
4. Framework Preset 选择 "Vite"

### 2.2 配置环境变量

在 Vercel 项目的 "Environment Variables" 中添加：

| Name | Value |
|------|-------|
| `VITE_API_URL` | 你的Railway后端URL (例如: `https://your-app-name.up.railway.app`) |

### 2.3 部署

点击 "Deploy"，Vercel 会自动构建并部署前端。

---

## 步骤 3: 验证部署

### 3.1 测试后端

访问你的 Railway URL:
```
https://your-app-name.up.railway.app/api/test
```

应该返回:
```json
{
  "success": true,
  "message": "后端服务正常运行！",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 3.2 测试前端

访问你的 Vercel URL:
```
https://your-project.vercel.app
```

尝试开始一个游戏，检查是否能正常调用 AI。

---

## 配置文件说明

### 前端配置

**vercel.json**
- 配置了 Vite 构建命令
- 环境变量 `VITE_API_URL` 用于指定后端 API 地址

**src/services/api.ts**
- 使用 `import.meta.env.VITE_API_URL` 获取后端地址
- 开发环境默认使用 `http://localhost:3001`
- 生产环境使用 Railway 提供的 URL

### 后端配置

**server/railway.json**
- Railway 部署配置
- 使用 NIXPACKS 自动构建

**server/.env**
- 本地开发环境变量
- **注意**: 这个文件不应该提交到 GitHub（已添加到 .gitignore）

---

## 常见问题

### Q: 前端提示 "无法连接到后端服务"

A: 检查以下两点：
1. Railway 后端是否成功部署
2. Vercel 的 `VITE_API_URL` 是否正确设置为 Railway URL

### Q: AI 不回答问题

A: 检查 Railway 环境变量：
1. `MINIMAX_API_KEY` 是否正确
2. `MINIMAX_API_URL` 是否正确
3. 查看 Railway 日志排查问题

### Q: 如何本地测试？

A: 
```bash
# 启动后端
cd server
npm install
npm start

# 启动前端（新终端）
npm run dev
```

---

## 部署检查清单

- [ ] Railway 后端部署成功
- [ ] Railway 环境变量配置完整
- [ ] Railway 后端 URL 已获取
- [ ] Vercel 前端环境变量 `VITE_API_URL` 已配置
- [ ] Vercel 前端部署成功
- [ ] 端到端测试通过

---

## 技术栈

- **前端**: React 18 + TypeScript + Tailwind CSS + Vite
- **后端**: Express.js + Node.js
- **部署**: Vercel + Railway
- **AI**: MiniMax-M2.5
