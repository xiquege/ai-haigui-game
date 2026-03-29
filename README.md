# AI 海龟汤游戏 🐢

一个使用 React + TypeScript + Tailwind CSS 构建的海龟汤推理游戏。

## 🚀 快速启动

### 方法一：使用启动脚本（推荐）

1. 双击项目目录中的 `start.bat` 文件
2. 等待依赖安装完成
3. 浏览器会自动打开 http://localhost:5173

### 方法二：手动命令

```bash
# 进入项目目录
cd ai-haigui-game

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 📁 项目结构

```
ai-haigui-game/
├── src/
│   ├── components/      # 组件目录
│   │   ├── ChatBox.tsx       # 聊天框组件
│   │   ├── GameCard.tsx      # 游戏卡片组件
│   │   ├── Message.tsx       # 消息组件
│   │   ├── StatusBar.tsx     # 状态栏组件
│   │   └── StoryReveal.tsx   # 汤底揭晓组件
│   ├── data/           # 数据目录
│   │   └── stories.ts   # 本地海龟汤题库
│   ├── pages/          # 页面目录
│   │   ├── Home.tsx     # 首页/游戏大厅
│   │   ├── Game.tsx     # 游戏页面
│   │   └── Result.tsx   # 结果页面
│   ├── types/          # 类型定义目录
│   │   ├── story.ts     # 故事类型
│   │   ├── message.ts   # 消息类型
│   │   ├── game.ts      # 游戏会话类型
│   │   └── index.ts      # 类型导出
│   ├── App.tsx          # 应用入口（路由配置）
│   ├── main.tsx         # React根组件
│   └── index.css        # Tailwind CSS入口
├── package.json        # 项目依赖
├── vite.config.ts      # Vite配置
├── tsconfig.json       # TypeScript配置
├── tailwind.config.js  # Tailwind配置
├── postcss.config.js   # PostCSS配置
└── index.html           # HTML入口
```

## ✨ 功能特点

- 🏠 **首页** - 展示多个海龟汤题目卡片
- 🎮 **游戏页面** - 提问获取"是/否/无关"回答
- 📜 **汤底揭晓** - 查看完整故事真相
- 📱 **响应式设计** - 支持手机、平板、桌面端

## 🛠️ 技术栈

- React 18
- TypeScript
- Vite 5
- Tailwind CSS 3
- React Router DOM 6

## ❓ 常见问题

### "npm 不是内部或外部命令"
请先安装 Node.js：https://nodejs.org/

### "端口已被占用"
尝试使用其他端口：
```bash
npm run dev -- --port 3000
```

### "依赖安装失败"
尝试清理缓存后重新安装：
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

## 📝 开发命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产版本
- `npm run lint` - 运行代码检查

---

祝你玩得开心！🎉