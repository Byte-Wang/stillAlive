// 全局配置文件
const config = {
  // API接口地址配置
  api: {
    baseUrl: 'https://api.example.com', // 真实接口基础地址
    endpoints: {
      lifespan: '/api/lifespan', // 寿命统计接口
      celebrities: '/api/celebrities', // 历史著名人物接口
      food: '/api/food', // 菜品推荐接口
      checkin: '/api/checkin', // 签到接口
      user: '/api/user', // 用户信息接口
      emergency: '/api/emergency' // 紧急联系人接口
    }
  },
  
  // Mock数据开关
  mock: {
    enabled: true, // 是否启用mock数据
    delay: 300 // mock数据延迟时间（毫秒）
  },
  
  // 应用配置
  app: {
    name: '活着么',
    maxEmergencyContacts: 3, // 最大紧急联系人数量
    checkinTimeoutDays: 3, // 签到超时天数
    deathRateDataPath: '../../utils/config/deathRateData.js' // 死亡人口数据路径
  }
};

module.exports = config;
