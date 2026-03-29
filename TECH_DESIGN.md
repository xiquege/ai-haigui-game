# AI 海龟汤游戏技术设计文档

## 1. 项目概述
本项目是一个 AI 驱动的海龟汤游戏网站。玩家进入网站后，可以选择一个海龟汤故事，通过输入问题与 AI 主持人进行互动，并依据 AI 返回的“是 / 否 / 无关”逐步推理故事真相。

本技术设计文档的目标，是明确第一版 MVP 的前端架构、数据模型、页面结构、核心流程、AI 接入方式与后续可扩展方向，方便直接进入开发阶段。

## 2. 技术栈
### 2.1 前端
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

### 2.2 状态管理
- React Hooks
  - useState
  - useContext
  - 可选：useReducer（用于管理游戏状态时更清晰）

### 2.3 后端
- Node.js + Express（可选）
- MVP 前期可先用前端本地模拟数据
- 正式接入 AI 时建议增加后端中转层，避免在前端暴露 API Key

### 2.4 AI API
- Minimax

选择原因：
- Token 成本低
- 适合高频问答型小游戏
- 适合 MVP 阶段快速验证玩法

## 3. 设计目标
第一版技术设计的核心目标不是做复杂系统，而是优先保证以下几点：
- 单局游戏流程完整可跑通
- 页面结构清晰、开发成本低
- AI 判题逻辑稳定可控
- 后续便于扩展题库、提示系统、用户系统

## 4. 项目结构设计
建议目录结构如下：

```txt
src/
  components/
    GameCard.tsx        # 游戏卡片
    ChatBox.tsx         # 聊天输入与消息容器
    Message.tsx         # 单条消息
    StoryReveal.tsx     # 汤底揭晓组件
    Header.tsx          # 页面头部（可选）
    StatusBar.tsx       # 当前局信息栏（可选）

  pages/
    Home.tsx            # 首页 / 游戏大厅
    Game.tsx            # 游戏页面
    Result.tsx          # 结果页面

  data/
    stories.ts          # 海龟汤故事数据

  context/
    GameContext.tsx     # 全局游戏状态（可选）

  services/
    ai.ts               # AI 请求封装
    game.ts             # 游戏逻辑相关方法

  types/
    story.ts            # Story 类型定义
    message.ts          # Message 类型定义
    game.ts             # GameSession / GameStatus 类型定义

  utils/
    formatter.ts        # 消息格式化等工具
    validator.ts        # AI 输出校验、问题合法性校验

  App.tsx
  main.tsx
```

## 5. 页面设计

### 5.1 Home.tsx
#### 页面职责
- 展示海龟汤题目列表
- 让用户选择游戏开始一局

#### 主要内容
- 页面标题
- 副标题 / 玩法说明
- 故事卡片列表

#### 依赖组件
- GameCard.tsx

---

### 5.2 Game.tsx
#### 页面职责
- 展示当前汤面
- 处理玩家提问
- 显示 AI 回答与历史记录
- 提供查看汤底 / 结束游戏功能

#### 主要内容
- 当前题目标题、难度、类型
- 汤面展示区
- 对话消息区
- 输入框与发送按钮
- 已提问次数
- 查看汤底按钮
- 结束游戏按钮

#### 依赖组件
- ChatBox.tsx
- Message.tsx
- StatusBar.tsx（可选）

---

### 5.3 Result.tsx
#### 页面职责
- 展示汤底
- 展示本局推理过程
- 提供再来一局操作

#### 主要内容
- 结果状态（猜出 / 放弃 / 退出）
- 完整汤底
- 本局聊天记录
- 再来一局按钮

#### 依赖组件
- StoryReveal.tsx
- Message.tsx

## 6. 组件设计

### 6.1 GameCard.tsx
#### 职责
展示单个故事卡片。

#### 输入属性建议
```ts
interface GameCardProps {
  story: Story;
  onStart: (storyId: string) => void;
}
```

#### 展示信息
- 标题
- 难度
- 简短描述（可选）
- 开始按钮

---

### 6.2 ChatBox.tsx
#### 职责
- 管理输入框
- 发送问题
- 渲染消息列表

#### 输入属性建议
```ts
interface ChatBoxProps {
  messages: Message[];
  onSend: (question: string) => void;
  disabled?: boolean;
}
```

#### 功能点
- 输入问题
- 发送按钮
- 禁用状态
- 自动滚动到底部

---

### 6.3 Message.tsx
#### 职责
展示单条聊天消息。

#### 输入属性建议
```ts
interface MessageProps {
  message: Message;
}
```

#### 区分显示
- user：右侧
- assistant：左侧
- system（可选）：居中或灰色提示

---

### 6.4 StoryReveal.tsx
#### 职责
展示完整汤底和揭晓内容。

#### 输入属性建议
```ts
interface StoryRevealProps {
  surface: string;
  bottom: string;
  result: 'solved' | 'gave_up' | 'quit';
}
```

## 7. 数据模型

### 7.1 Story
```ts
export interface Story {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  surface: string;
  bottom: string;
}
```

### 7.2 Message
```ts
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}
```

### 7.3 GameSession
建议新增一层会话模型，便于管理页面状态。

```ts
export type GameStatus = 'idle' | 'playing' | 'revealed' | 'ended';
export type GameResult = 'solved' | 'gave_up' | 'quit' | null;

export interface GameSession {
  storyId: string;
  status: GameStatus;
  result: GameResult;
  askCount: number;
  messages: Message[];
  startedAt: number;
  endedAt?: number;
}
```

## 8. 本地数据设计
MVP 初期可直接在 `data/stories.ts` 中维护固定题库。

```ts
import { Story } from '../types/story';

export const stories: Story[] = [
  {
    id: '1',
    title: '深夜的敲门声',
    difficulty: 'easy',
    surface: '一个男人听到敲门声后立刻跳楼了。',
    bottom: '他住在潜艇里，听到敲门声说明潜艇进水了。'
  }
];
```

建议：
- 第一版先放 10 到 20 个故事
- 人工精选，优先保证可玩性

## 9. 状态管理设计

### 9.1 MVP 推荐方案
如果页面层级不深，可优先使用：
- 页面级 `useState`
- 必要时用 `useContext` 共享当前局数据

### 9.2 推荐状态拆分
在 `Game.tsx` 中可拆为以下状态：

```ts
const [story, setStory] = useState<Story | null>(null);
const [messages, setMessages] = useState<Message[]>([]);
const [askCount, setAskCount] = useState(0);
const [loading, setLoading] = useState(false);
const [status, setStatus] = useState<GameStatus>('idle');
```

### 9.3 何时考虑 useReducer
当以下逻辑增多时，建议改为 `useReducer`：
- 问答状态复杂
- 需要统一处理 reveal / reset / end / solved
- 后续加入提示系统、倒计时、提问上限

## 10. 路由设计
建议使用 React Router，路由如下：

```txt
/             -> Home
/game/:id     -> Game
/result/:id   -> Result
```

说明：
- `:id` 表示当前故事 ID
- Result 页面可通过状态或缓存读取上一局数据
- 若不想复杂化，也可以用全局状态管理当前局，再通过 `/result` 跳转

## 11. 核心流程设计

### 11.1 玩家游戏流程
1. 玩家进入首页
2. 选择故事
3. 进入游戏页面并显示汤面
4. 玩家输入问题
5. 系统调用 AI 判题
6. AI 返回“是 / 否 / 无关”
7. 消息加入历史记录
8. 玩家继续提问，或查看汤底 / 结束游戏
9. 进入结果页面
10. 查看汤底并选择再来一局

### 11.2 消息处理流程
```txt
用户输入问题
-> 前端校验输入是否为空
-> 将用户消息加入 messages
-> 调用 ai.ts 中的 askAI 方法
-> 获得 AI 返回结果
-> 校验返回值是否合法
-> 将 AI 消息加入 messages
-> askCount + 1
```

## 12. AI 接入设计

### 12.1 MVP 阶段接入方式
前期有两种实现方式：

#### 方式 A：纯前端模拟
适合：
- 先做 UI
- 不接真 AI
- 快速跑通交互流程

方式：
- 写一个 mock 函数
- 随机返回“是 / 否 / 无关”或按预设规则返回

#### 方式 B：接真实 Minimax API
适合：
- 验证真实判题体验
- 测试 Prompt 稳定性

建议：
- 本地开发阶段可先 mock
- 页面跑通后再切真实 API

### 12.2 推荐请求封装
在 `services/ai.ts` 中统一管理 AI 调用。

```ts
export async function askAI(params: {
  surface: string;
  bottom: string;
  question: string;
}): Promise<'是' | '否' | '无关'> {
  // 调用 Minimax API
}
```

### 12.3 输出校验
由于模型有概率返回额外文本，必须在前端或后端做一层校验：

```ts
const ALLOWED_RESPONSES = ['是', '否', '无关'] as const;
```

如果返回内容不在允许列表中：
- 兜底为“无关”
- 或提示“回答异常，请重试”

## 13. Prompt 设计

### 13.1 基础 Prompt
```txt
你是一个海龟汤游戏的主持人。

当前故事的汤面是：{surface}
故事的汤底是：{bottom}

玩家会向你提问，你只能回答以下三种之一：
1. "是"：玩家的猜测与汤底一致
2. "否"：玩家的猜测与汤底矛盾
3. "无关"：玩家的猜测与汤底无关，无法判断

注意：
1. 严格根据汤底判断，不要额外推理
2. 只回答"是"、"否"、"无关"，不要解释
3. 保持神秘感，不要透露汤底

玩家问：{question}
请回答：
```

### 13.2 优化建议
建议把 Prompt 再加强一层约束：
- 不允许输出标点、换行和解释
- 输出必须是单个词
- 遇到歧义问题优先输出“无关”

推荐加强版：

```txt
你是海龟汤游戏主持人，只负责裁定问题，不负责聊天。

已知汤面：{surface}
已知汤底：{bottom}

请根据汤底判断玩家的问题，只能输出以下三个词之一：
是
否
无关

规则：
- 只能输出这三个词之一
- 不要输出任何解释、标点、语气词或额外内容
- 不要补充线索
- 不要提前泄露真相
- 如果问题表述模糊、包含多个子问题、或无法直接根据汤底判断，输出“无关”

玩家问题：{question}
输出：
```

## 14. 服务层设计

### 14.1 ai.ts
负责：
- 拼接 Prompt
- 调用 Minimax API
- 清洗返回结果
- 兜底输出标准值

### 14.2 game.ts
负责：
- 初始化一局游戏
- 重置游戏
- 统计提问次数
- 结束游戏
- 判断是否进入结果页

## 15. 错误处理设计

### 15.1 输入为空
- 禁止发送
- 提示用户输入内容

### 15.2 AI 接口报错
- 显示错误提示
- 保留当前消息记录
- 支持重试

### 15.3 AI 返回非法内容
- 统一兜底为“无关”
- 记录日志，便于后续排查

### 15.4 用户输入过长或不是问题
- 可先允许发送
- 后续再增加规则校验
- V1.5 再考虑加入“请一次只问一个清晰问题”的提示

## 16. 开发阶段建议

### 16.1 第一阶段：静态页面
- 完成 Home / Game / Result 页面
- 完成基本样式与路由
- 接本地 stories 数据

### 16.2 第二阶段：本地假数据交互
- 实现发送消息
- 实现 mock AI 回复
- 打通完整游戏流程

### 16.3 第三阶段：接入 Minimax
- 替换 mock 请求
- 测试 Prompt 稳定性
- 增加非法输出校验

### 16.4 第四阶段：优化体验
- 自动滚动消息
- Loading 状态
- 错误提示
- 更好的揭晓页表现

## 17. 可扩展方向
后续可在当前结构上扩展：
- 用户登录系统
- 历史记录保存
- 排行榜
- 提示系统
- 自定义出题
- 多人模式
- 后端数据库存储

## 18. 推荐开发顺序
最推荐的实现顺序是：
1. 先写类型定义
2. 再写 stories 本地数据
3. 搭页面和路由
4. 做聊天交互
5. 用 mock 跑通流程
6. 再接 Minimax API
7. 最后补体验优化和异常处理

## 19. 结论
这套技术设计的重点，不是一开始就做复杂后端，而是先用 React + TypeScript + Vite 搭出一个能完整游玩的前端 MVP，再逐步接入真实 AI 与后端能力。

对于 AI 海龟汤这个项目，第一版真正重要的是三件事：
- 页面闭环跑通
- AI 判题结果稳定
- 代码结构便于后续扩展

只要这三点成立，后面再加题库、用户系统和更多玩法，成本都会低很多。

