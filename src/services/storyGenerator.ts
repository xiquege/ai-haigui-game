import { TStory } from '../types';

function generateStoryId(): string {
  return `ai-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}

const fallbackStories: TStory[] = [
  {
    id: generateStoryId(),
    title: '宠物的聪明',
    difficulty: 'easy',
    surface: '狗狗每次听到门铃就会躲起来。',
    bottom: '它以为有外卖，其实主人网购的是狗粮。'
  },
  {
    id: generateStoryId(),
    title: '健身的效果',
    difficulty: 'easy',
    surface: '男生健身三个月，却变胖了。',
    bottom: '他练完总觉得自己该吃点好的奖励自己。'
  },
  {
    id: generateStoryId(),
    title: '生日的惊喜',
    difficulty: 'medium',
    surface: '女生生日收到男友的红包，却哭笑不得。',
    bottom: '红包里是521元，正好够买他看中的游戏皮肤。'
  },
  {
    id: generateStoryId(),
    title: '迟到的原因',
    difficulty: 'easy',
    surface: '员工每周一都迟到，老板却不罚他。',
    bottom: '他是外卖员，周一单最多，他在送单。'
  },
  {
    id: generateStoryId(),
    title: '消失的wifi',
    difficulty: 'medium',
    surface: '室友每次洗澡时wifi就断了，其他时候都正常。',
    bottom: '浴室热水器漏电，室友在用自己的洗澡时间修电路。'
  },
  {
    id: generateStoryId(),
    title: '加班的理由',
    difficulty: 'medium',
    surface: '员工每天都加班到很晚，但工作效率却越来越高。',
    bottom: '他不想回家带娃，公司有空调有零食还有加班费。'
  },
  {
    id: generateStoryId(),
    title: '精准的预言',
    difficulty: 'hard',
    surface: '算命先生预言某人明天会在树下捡到钱，结果真的发生了。',
    bottom: '那是算命先生自己埋的钱，他每天都在同一个地方埋钱测试命中率。'
  },
  {
    id: generateStoryId(),
    title: '完美的犯罪',
    difficulty: 'hard',
    surface: '富豪在密室被杀，地上有水渍和碎玻璃，但没有任何线索。',
    bottom: '凶手是冰人，用冰刀杀人，冰刀融化后只剩水，玻璃是冰块撞碎的。'
  }
];

function getFallbackStory(difficulty?: 'easy' | 'medium' | 'hard'): TStory {
  if (difficulty) {
    const filtered = fallbackStories.filter(s => s.difficulty === difficulty);
    if (filtered.length > 0) {
      return { ...filtered[Math.floor(Math.random() * filtered.length)], id: generateStoryId() };
    }
  }

  return { ...fallbackStories[Math.floor(Math.random() * fallbackStories.length)], id: generateStoryId() };
}

export async function generateStory(difficulty?: 'easy' | 'medium' | 'hard'): Promise<TStory> {
  console.log('使用备用题目');
  return getFallbackStory(difficulty);
}

export { generateStory as default };