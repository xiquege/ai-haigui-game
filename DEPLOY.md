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
- **AI判断**: 本地算法 (无需外部AI API)

---

## 概述

本游戏使用**本地判断算法**来回答"是"、"否"或"无关"，无需依赖任何外部AI服务。这意味着：

- ✅ **零成本** - 不需要付费的AI API
- ✅ **快速响应** - 本地计算，无需网络延迟
- ✅ **稳定可靠** - 不受第三方服务可用性影响
- ✅ **隐私安全** - 所有数据都在本地处理

---

## 步骤 1: 部署后端到 Railway

### 1.1 创建 Railway 项目

1. 访问 [Railway](https://railway.app) 并登录
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择 `ai-haigui-game` 仓库
4. Railway 会自动检测到 Node.js 项目

### 1.2 配置环境变量（可选）

后端**不需要**任何外部API配置，但如果需要可以设置：

```env
PORT=3001
```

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
  "mode": "local",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 3.2 测试前端

访问你的 Vercel URL:
```
https://your-project.vercel.app
```

尝试开始一个游戏，测试问答功能是否正常。

---

## 本地开发

### 启动后端

```bash
cd server
npm install
npm start
```

后端会在 `http://localhost:3001` 运行。

### 启动前端

```bash
npm install
npm run dev
```

前端会在 `http://localhost:5173` 运行（Vite默认端口）。

---

## 技术说明

### 本地判断算法

游戏使用基于关键词匹配的判断算法：

1. **关键词提取** - 从汤面、汤底和用户问题中提取关键词
2. **语义评分** - 计算问题与故事的语义相似度
3. **答案判断**：
   - 相似度 ≥ 40% → "是"
   - 相似度 ≤ 10% → "无关"
   - 其他情况 → "否"
4. **答案检测** - 检测用户是否猜出了正确答案

### 性能特点

- 响应时间 < 50ms
- 内存占用 < 10MB
- 无需GPU或高性能服务器

---

## 常见问题

### Q: 如何升级为AI判断？

如需使用真实的AI模型（如MiniMax、OpenAI等），可以：

1. 在后端添加AI API调用逻辑
2. 设置相应的环境变量
3. 修改判断逻辑使用AI返回的结果

### Q: 后端部署失败怎么办？

检查 Railway 的部署日志，确保：
1. Node.js 版本兼容
2. 所有依赖正确安装
3. 端口配置正确（默认 3001）

---

## 部署检查清单

- [ ] Railway 后端部署成功
- [ ] Railway 后端 URL 已获取
- [ ] Vercel 前端环境变量 `VITE_API_URL` 已配置
- [ ] Vercel 前端部署成功
- [ ] 端到端测试通过

---

## 技术栈

- **前端**: React 18 + TypeScript + Tailwind CSS + Vite
- **后端**: Express.js + Node.js
- **部署**: Vercel + Railway
- **判断逻辑**: 本地关键词匹配算法
