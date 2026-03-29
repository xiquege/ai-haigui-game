# Agents.md

## 1. 目标
本文件用于约束参与本项目开发的 AI Agent / 编码助手的行为，确保实现风格统一、结构清晰、优先交付 MVP 核心功能。

项目名称：AI 海龟汤游戏网站

项目目标：
- 使用 React + TypeScript + Tailwind CSS 构建一个可游玩的 AI 海龟汤网站
- 玩家可以查看汤面、输入问题、获得 AI 的“是 / 否 / 无关”回答
- 支持查看汤底、结束游戏、再来一局

---

## 2. Agent 工作原则
所有参与开发的 Agent 必须遵守以下原则：

1. 优先实现核心功能，不做与 MVP 无关的复杂设计
2. 保持代码简洁、可读、可维护
3. 优先保证类型安全
4. 优先保证组件可复用
5. 不泄露任何 API Key 或敏感配置
6. 先保证能跑通，再做美化和增强
7. 每完成一个功能，都应考虑手动测试是否可验证

---

## 3. 项目技术约束
### 3.1 必须使用
- React
- TypeScript
- Tailwind CSS
- 函数式组件
- Hooks

### 3.2 推荐使用
- React Router 进行页面路由管理
- useState 管理局部状态
- useContext 或 useReducer 管理全局游戏状态（如后续需要）

### 3.3 暂不引入
在 MVP 阶段，除非明确需要，否则不要主动引入：
- Redux
- Zustand
- 重型 UI 框架
- 复杂表单库
- 动画库
- 数据库
- 登录系统

原因：避免过度设计，优先跑通游戏闭环。

---

## 4. 开发范围
### 4.1 当前必须实现
- 首页 / 游戏大厅
- 游戏页面
- 结果 / 汤底页面
- 本地海龟汤题库
- 聊天输入与消息展示
- AI 回答结果展示
- 查看汤底
- 结束游戏
- 再来一局

### 4.2 当前不要主动实现
- 用户登录
- 排行榜
- 历史记录存储
- 多人模式
- 社区分享
- 自定义题目后台

如果未被明确要求，不要提前开发这些内容。

---

## 5. 代码规范
### 5.1 命名规范
- 组件名使用 PascalCase
  - 例如：`GameCard`、`ChatBox`
- 函数名使用 camelCase
  - 例如：`handleSendMessage`、`startGame`
- 常量使用 UPPER_SNAKE_CASE
  - 例如：`MAX_ASK_COUNT`
- 类型定义以 `T` 开头
  - 例如：`TStory`、`TMessage`、`TGameStatus`

### 5.2 组件规范
- 使用函数式组件
- 组件职责单一
- 公共 UI 逻辑尽量抽离
- Props 必须定义清晰类型
- 非必要不要写过大的“上帝组件”

### 5.3 TypeScript 规范
- 不要滥用 `any`
- 优先使用显式类型
- 所有核心数据结构必须有类型定义
- API 返回值必须标注类型
- 状态字段使用联合类型时要尽量收窄

### 5.4 注释规范
需要对以下内容加注释：
- 核心业务逻辑
- 不明显的状态切换逻辑
- AI 调用与返回值清洗逻辑
- 边界处理逻辑

不要写无意义注释，例如：
- `// 定义一个变量`
- `// 设置状态`

注释要解释“为什么这样做”，而不是重复“代码在做什么”。

---

## 6. UI 与样式规范
### 6.1 整体风格
- 神秘悬疑
- 深蓝色调
- 简洁克制
- 以可读性优先

### 6.2 视觉基准
- 背景主色：`bg-slate-900`
- 强调色：`text-amber-400`
- 圆角：`rounded-lg`
- 阴影：`shadow-lg`

### 6.3 页面要求
- 首页使用卡片式布局展示题目
- 游戏页采用聊天式布局
- 结果页要有“揭晓真相”的层次感

### 6.4 适配要求
- 必须优先考虑移动端适配
- 在窄屏下仍应保证：
  - 输入框可用
  - 按钮不挤压
  - 消息记录可滚动
  - 文字可读

---

## 7. 项目结构建议
推荐结构如下：

```txt
src/
  components/
    GameCard.tsx
    ChatBox.tsx
    Message.tsx
    StoryReveal.tsx
    StatusBar.tsx

  pages/
    Home.tsx
    Game.tsx
    Result.tsx

  data/
    stories.ts

  services/
    ai.ts

  types/
    story.ts
    message.ts
    game.ts

  utils/
    validator.ts
    formatter.ts

  App.tsx
  main.tsx
```

Agent 在实现时，应尽量遵循这个结构，不要随意把所有逻辑堆到页面文件里。

---

## 8. 数据模型约束
### 8.1 TStory
```ts
export type TDifficulty = 'easy' | 'medium' | 'hard';

export interface TStory {
  id: string;
  title: string;
  difficulty: TDifficulty;
  surface: string;
  bottom: string;
}
```

### 8.2 TMessage
```ts
export type TMessageRole = 'user' | 'assistant' | 'system';

export interface TMessage {
  id: string;
  role: TMessageRole;
  content: string;
  timestamp: number;
}
```

### 8.3 TGameSession
```ts
export type TGameStatus = 'idle' | 'playing' | 'revealed' | 'ended';
export type TGameResult = 'solved' | 'gave_up' | 'quit' | null;

export interface TGameSession {
  storyId: string;
  status: TGameStatus;
  result: TGameResult;
  askCount: number;
  messages: TMessage[];
  startedAt: number;
  endedAt?: number;
}
```

---

## 9. AI 调用约束
### 9.1 基本要求
AI 在本项目中扮演“主持人”，不是普通聊天助手。

它只能根据汤底，返回以下三种结果之一：
- 是
- 否
- 无关

### 9.2 Prompt 原则
Agent 在实现 `ai.ts` 时必须保证：
- Prompt 明确传入 `surface`
- Prompt 明确传入 `bottom`
- Prompt 明确传入 `question`
- 明确要求模型只能输出“是 / 否 / 无关”之一
- 遇到模糊问题时优先返回“无关”

### 9.3 安全要求
- API Key 不得硬编码在前端源码中
- 必须使用环境变量
- 前端不应直接暴露私密配置
- 若接真实 API，优先增加后端中转层

### 9.4 输出校验
即使 Prompt 已限制，仍必须做返回值校验。

允许值：
```ts
const ALLOWED_AI_RESPONSES = ['是', '否', '无关'] as const;
```

若模型返回非法结果：
- 统一兜底为“无关”
- 或返回固定错误提示并支持重试

---

## 10. 状态管理约束
### 10.1 MVP 阶段
优先使用：
- `useState`
- 必要时 `useContext`

### 10.2 状态拆分建议
每局游戏至少要维护：
- 当前故事
- 对话记录
- 已提问次数
- 当前状态
- AI 请求 loading 状态
- 结果状态

### 10.3 不要做的事
- 不要一开始就搭复杂全局状态体系
- 不要为了“未来可能扩展”而过度抽象
- 不要在多个组件里复制一份相同状态

---

## 11. 页面行为约束
### 11.1 Home 页面
必须支持：
- 展示故事卡片列表
- 点击进入游戏

### 11.2 Game 页面
必须支持：
- 展示汤面
- 输入问题
- 发送消息
- 展示 AI 回复
- 展示消息历史
- 查看汤底
- 结束游戏

### 11.3 Result 页面
必须支持：
- 展示完整汤底
- 展示本局记录
- 再来一局

---

## 12. 交互与边界处理
Agent 在开发时必须考虑以下场景：

### 12.1 输入为空
- 禁止发送
- 或给出轻提示

### 12.2 AI 请求中重复点击发送
- 按钮应禁用
- 防止重复提交

### 12.3 AI 接口异常
- 保留已有消息
- 给出可理解的错误提示
- 允许用户再次尝试

### 12.4 AI 返回非法内容
- 进行统一清洗
- 兜底为“无关”或错误提示

### 12.5 长消息显示
- 保证自动换行
- 不要让布局溢出

---

## 13. 测试要求
### 13.1 每完成功能后必须手动测试
包括但不限于：
- 页面跳转是否正常
- 输入发送是否正常
- AI 回复是否显示正确
- 查看汤底是否正常
- 再来一局是否能重置状态

### 13.2 响应式测试
至少测试以下宽度：
- 手机窄屏
- 普通手机宽度
- 平板
- 桌面端

### 13.3 AI 判题测试
至少验证以下情况：
- 正常问题
- 无关问题
- 模糊问题
- 多次连续提问
- 模型异常输出时的兜底逻辑

---

## 14. 实现优先级
Agent 必须按以下顺序推进：

1. 类型定义
2. 本地故事数据
3. 页面路由与基础布局
4. 卡片列表与进入游戏
5. 聊天消息展示
6. 输入发送流程
7. mock AI 或真实 AI 接入
8. 汤底揭晓与结果页
9. 状态重置与再来一局
10. 异常处理与移动端优化

不要跳过前置步骤直接做装饰性内容。

---

## 15. 完成标准
一个功能只有满足以下条件，才算完成：
- 代码可运行
- 类型正确
- 页面显示正常
- 移动端不崩
- 基本手动测试通过
- 没有暴露敏感信息

---

## 16. Agent 输出要求
当 Agent 生成代码时，应满足以下要求：
- 给出完整可运行代码，而不是只给片段
- 文件路径要清晰
- 关键逻辑适当加注释
- 不要凭空假设未定义的数据结构
- 不要生成与现有规范冲突的命名

如果是修改已有文件，应尽量最小改动，保持原有结构稳定。

---

## 17. 最终原则
这个项目的第一目标，不是做一个“看起来很复杂”的 AI 网站，而是做一个：
- 能玩
- 稳定
- 简洁
- 方便继续迭代

所有 Agent 都应围绕这个目标执行，不做无关炫技，不做过度工程化，不做脱离 MVP 的扩展实现。

