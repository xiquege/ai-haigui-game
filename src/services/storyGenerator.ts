import { TStory } from '../types';

function getFallbackStory(difficulty?: 'easy' | 'medium' | 'hard'): TStory {
  const allStories: TStory[] = [
    {
      id: `ai-${Date.now()}-1`,
      title: '宠物的聪明',
      difficulty: 'medium',
      surface: '狗狗每次听到门铃就会躲起来。',
      bottom: '它以为有外卖，其实主人网购的是狗粮。'
    },
    {
      id: `ai-${Date.now()}-2`,
      title: '健身的效果',
      difficulty: 'easy',
      surface: '男生健身三个月，却变胖了。',
      bottom: '他练完总觉得自己该吃点好的奖励自己。'
    },
    {
      id: `ai-${Date.now()}-3`,
      title: '生日的惊喜',
      difficulty: 'medium',
      surface: '女生生日收到男友的红包，却哭笑不得。',
      bottom: '红包里是521元，正好够买他看中的游戏皮肤。'
    },
    {
      id: `ai-${Date.now()}-4`,
      title: '迟到的原因',
      difficulty: 'easy',
      surface: '员工每周一都迟到，老板却不罚他。',
      bottom: '他是外卖员，周一单最多，他在送单。'
    }
  ];

  if (difficulty) {
    const filtered = allStories.filter(s => s.difficulty === difficulty);
    if (filtered.length > 0) {
      return filtered[Math.floor(Math.random() * filtered.length)];
    }
  }

  return allStories[Math.floor(Math.random() * allStories.length)];
}

export async function generateStory(difficulty?: 'easy' | 'medium' | 'hard'): Promise<TStory> {
  console.log('使用备用题目');
  return getFallbackStory(difficulty);
}

export { generateStory as default };