// Mock数据
const mockData = {
  // 寿命统计接口
  lifespan: (options) => {
    const age = options.data?.age || 25;
    return {
      success: true,
      data: {
        livedDays: age * 365,
        expectedLifespan: 75,
        remainingDays: (75 - age) * 365
      }
    };
  },

  // 历史著名人物接口
  celebrities: (options) => {
    const age = options.data?.age || 25;
    const allCelebrities = [
      { id: 1, name: '王勃', lifespan: 26, description: '唐代著名诗人，与杨炯、卢照邻、骆宾王并称为"初唐四杰"' },
      { id: 2, name: '李贺', lifespan: 27, description: '唐代著名诗人，有"诗鬼"之称' },
      { id: 3, name: '郭嘉', lifespan: 38, description: '东汉末年曹操帐下著名谋士' },
      { id: 4, name: '周瑜', lifespan: 36, description: '东汉末年孙权帐下名将，赤壁之战主要指挥者之一' },
      { id: 5, name: '岳飞', lifespan: 39, description: '南宋抗金名将，民族英雄' },
      { id: 6, name: '霍去病', lifespan: 24, description: '西汉名将，抗击匈奴的民族英雄' },
      { id: 7, name: '徐志摩', lifespan: 34, description: '现代诗人、散文家' },
      { id: 8, name: '顾城', lifespan: 37, description: '现代诗人，朦胧诗派的重要代表' }
    ];
    
    // 筛选寿命小于用户年龄的人物
    const filteredCelebrities = allCelebrities.filter(celebrity => celebrity.lifespan < age);
    
    return {
      success: true,
      data: filteredCelebrities
    };
  },

  // 菜品推荐接口
  food: () => {
    const allDishes = [
      {
        id: 1,
        name: '宫保鸡丁',
        ingredients: '鸡胸肉、花生米、干辣椒、葱、姜、蒜、生抽、老抽、料酒、糖、盐',
        steps: '1. 鸡胸肉切丁，用生抽、料酒腌制10分钟\n2. 花生米炸香备用\n3. 锅中放油，爆香葱姜蒜和干辣椒\n4. 放入鸡丁翻炒至变色\n5. 加入调料和花生米翻炒均匀即可',
        imageUrl: 'https://img.example.com/gongbao.jpg'
      },
      {
        id: 2,
        name: '鱼香肉丝',
        ingredients: '猪里脊、胡萝卜、青椒、木耳、葱、姜、蒜、生抽、老抽、醋、糖、盐',
        steps: '1. 猪里脊切丝，用淀粉、生抽腌制10分钟\n2. 胡萝卜、青椒、木耳切丝\n3. 锅中放油，爆香葱姜蒜\n4. 放入肉丝翻炒至变色\n5. 加入配菜和调料翻炒均匀即可',
        imageUrl: 'https://img.example.com/yuxiang.jpg'
      },
      {
        id: 3,
        name: '糖醋排骨',
        ingredients: '排骨、姜、蒜、生抽、老抽、醋、糖、料酒、盐',
        steps: '1. 排骨焯水备用\n2. 锅中放油，爆香姜蒜\n3. 放入排骨翻炒至表面金黄\n4. 加入调料和适量水，大火烧开后转小火炖30分钟\n5. 大火收汁即可',
        imageUrl: 'https://img.example.com/tangcu.jpg'
      },
      {
        id: 4,
        name: '麻婆豆腐',
        ingredients: '豆腐、牛肉末、豆瓣酱、花椒粉、葱、姜、蒜、生抽、老抽、糖、盐',
        steps: '1. 豆腐切块，焯水备用\n2. 锅中放油，爆香葱姜蒜和豆瓣酱\n3. 放入牛肉末翻炒至变色\n4. 加入豆腐和调料，小火炖5分钟\n5. 撒上花椒粉和葱花即可',
        imageUrl: 'https://img.example.com/mapo.jpg'
      },
      {
        id: 5,
        name: '红烧肉',
        ingredients: '五花肉、姜、蒜、生抽、老抽、料酒、糖、盐',
        steps: '1. 五花肉切块，焯水备用\n2. 锅中放油，爆香姜蒜\n3. 放入五花肉翻炒至表面金黄\n4. 加入调料和适量水，大火烧开后转小火炖60分钟\n5. 大火收汁即可',
        imageUrl: 'https://img.example.com/hongshao.jpg'
      },
      {
        id: 6,
        name: '酸辣土豆丝',
        ingredients: '土豆、干辣椒、葱、姜、蒜、醋、糖、盐',
        steps: '1. 土豆切丝，泡水备用\n2. 锅中放油，爆香葱姜蒜和干辣椒\n3. 放入土豆丝翻炒至断生\n4. 加入醋、糖、盐调味，翻炒均匀即可',
        imageUrl: 'https://img.example.com/suanla.jpg'
      }
    ];
    
    // 随机选择3道菜
    const shuffled = [...allDishes].sort(() => 0.5 - Math.random());
    const selectedDishes = shuffled.slice(0, 3);
    
    return {
      success: true,
      data: selectedDishes
    };
  },

  // 签到接口
  checkin: () => {
    return {
      success: true,
      data: {
        checkinSuccess: true,
        consecutiveDays: 5,
        totalCheckins: 10
      }
    };
  },

  // 用户信息接口
  user: () => {
    return {
      success: true,
      data: {
        id: 1,
        nickname: '测试用户',
        avatarUrl: 'https://img.example.com/avatar.jpg',
        birthDate: '1995-01-01',
        lastCheckinDate: new Date().toISOString(),
        consecutiveDays: 5,
        totalDays: 10000
      }
    };
  },

  // 紧急联系人接口
  emergency: () => {
    return {
      success: true,
      data: {
        contacts: [
          { id: 1, name: '张三', contactInfo: '13800138000' },
          { id: 2, name: '李四', contactInfo: '13900139000' }
        ]
      }
    };
  }
};

module.exports = mockData;
