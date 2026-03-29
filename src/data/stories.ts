import { TStory } from '../types';

export const easyStories: TStory[] = [
  {
    id: 'e1',
    title: '减肥的真相',
    difficulty: 'easy',
    surface: '女生一个月瘦了10斤，同事都问她怎么做到的。',
    bottom: '她失恋了，吃不下东西。'
  },
  {
    id: 'e2',
    title: '健身的效果',
    difficulty: 'easy',
    surface: '男生健身三个月，体型却越来越圆润。',
    bottom: '他每次健身后都觉得自己该吃点好的奖励自己。'
  },
  {
    id: 'e3',
    title: '迟到的原因',
    difficulty: 'easy',
    surface: '员工每周一都迟到，老板却从不扣他工资。',
    bottom: '他是外卖员，周一订单最多，他在送餐。'
  },
  {
    id: 'e4',
    title: '抢红包',
    difficulty: 'easy',
    surface: '群里发红包，有人每次都秒抢，却从不说谢谢。',
    bottom: '那是老板的小号，在测试谁在线。'
  },
  {
    id: 'e5',
    title: '贴心的男友',
    difficulty: 'easy',
    surface: '女生生日收到男友521红包，却气得想哭。',
    bottom: '红包刚好够买他想要的那款游戏皮肤。'
  },
  {
    id: 'e6',
    title: '聪明的狗狗',
    difficulty: 'easy',
    surface: '狗狗每次听到门铃就会躲起来。',
    bottom: '它以为有外卖，其实主人网购的是狗粮。'
  }
];

export const mediumStories: TStory[] = [
  {
    id: 'm1',
    title: '神秘的电话',
    difficulty: 'medium',
    surface: '老人每天凌晨3点都会接到电话，接起来却没人说话。',
    bottom: '那是孙子的闹钟，孙子想奶奶了但不敢说话。'
  },
  {
    id: 'm2',
    title: '奇怪的乘客',
    difficulty: 'medium',
    surface: '出租车司机每次遇到穿红衣的乘客都会拒载。',
    bottom: '他老婆穿红衣，他说红色不吉利，其实是老婆不让坐别的车。'
  },
  {
    id: 'm3',
    title: '消失的wifi',
    difficulty: 'medium',
    surface: '室友每次洗澡时wifi就断了，其他时候都正常。',
    bottom: '浴室热水器漏电，室友在用自己的洗澡时间修电路。'
  },
  {
    id: 'm4',
    title: '加班的理由',
    difficulty: 'medium',
    surface: '员工每天都加班到很晚，但工作效率却越来越高。',
    bottom: '他不想回家带娃，公司有空调有零食还有加班费。'
  },
  {
    id: 'm5',
    title: '爱美的妈妈',
    difficulty: 'medium',
    surface: '妈妈每天早起化妆，但今天出门买菜却素颜。',
    bottom: '今天是超市打折日，妈妈怕被认出来。'
  },
  {
    id: 'm6',
    title: '神奇的纸巾',
    difficulty: 'medium',
    surface: '每次卫生纸用完，新换的总是上一卷的最后一个。',
    bottom: '老公把新卷放在旧卷后面，因为先用的永远是下一卷。'
  }
];

export const hardStories: TStory[] = [
  {
    id: 'h1',
    title: '遗嘱的秘密',
    difficulty: 'hard',
    surface: '老人立遗嘱把所有财产给保姆，儿子却很高兴。',
    bottom: '保姆其实是老人的亲闺女，年轻时走散了。'
  },
  {
    id: 'h2',
    title: '空荡的教室',
    difficulty: 'hard',
    surface: '深夜教学楼已经熄灯，但有一间教室的投影仪亮着。',
    bottom: '那是美术学院在做毕设投影测试，学生已经走了，忘关投影了。'
  },
  {
    id: 'h3',
    title: '精准的预言',
    difficulty: 'hard',
    surface: '算命先生预言某人明天会在树下捡到钱，结果真的发生了。',
    bottom: '那是算命先生自己埋的钱，他每天都在同一个地方埋钱测试命中率。'
  },
  {
    id: 'h4',
    title: '消失的凶手',
    difficulty: 'hard',
    surface: '密室杀人案，现场没有任何出口，监控显示没人进出过。',
    bottom: '凶手是暖气维修工，从通风管道钻进来的，修完又钻出去了。'
  },
  {
    id: 'h5',
    title: '奇怪的报警',
    difficulty: 'hard',
    surface: '女子报警说被跟踪，但警察到时跟踪者已消失。',
    bottom: '跟踪者是她的双胞胎妹妹，两人在玩抓迷藏游戏。'
  },
  {
    id: 'h6',
    title: '完美的犯罪',
    difficulty: 'hard',
    surface: '富豪在密室被杀，地上有水渍和碎玻璃，但没有任何线索。',
    bottom: '凶手是冰人，用冰刀杀人，冰刀融化后只剩水，玻璃是冰块撞碎的。'
  }
];

export const storiesPool = [...easyStories, ...mediumStories, ...hardStories];