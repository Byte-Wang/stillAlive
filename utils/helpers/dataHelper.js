// 数据处理工具类
const deathRateData = require('../config/deathRateData.js');

const dataHelper = {
  /**
   * 计算用户寿命击败全国用户的百分比
   * @param {number} age 用户年龄
   * @returns {number} 击败百分比
   */
  calculateLifespanPercentage(age) {
    // 计算年龄以下的死亡人数总和
    const totalDeathBelowAge = deathRateData
      .filter(item => item.年龄 <= age)
      .reduce((sum, item) => sum + item.死亡人数, 0);
    
    // 计算总死亡人数
    const totalDeath = deathRateData.reduce((sum, item) => sum + item.死亡人数, 0);
    
    // 计算击败百分比
    const percentage = Math.round((totalDeathBelowAge / totalDeath) * 100);
    return percentage;
  },

  /**
   * 生成随机ID
   * @returns {string} 随机ID
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  /**
   * 从数组中随机选择指定数量的元素
   * @param {Array} array 源数组
   * @param {number} count 选择数量
   * @returns {Array} 随机选择的元素数组
   */
  getRandomElements(array, count) {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  },

  /**
   * 处理签到状态
   * @param {Date|string} lastCheckinDate 最后签到日期
   * @returns {Object} 签到状态对象
   */
  processCheckinStatus(lastCheckinDate) {
    const today = new Date();
    const lastDate = lastCheckinDate ? new Date(lastCheckinDate) : null;
    
    // 重置时间为00:00:00
    today.setHours(0, 0, 0, 0);
    if (lastDate) {
      lastDate.setHours(0, 0, 0, 0);
    }
    
    const diffTime = today - lastDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      hasCheckedInToday: diffDays === 0,
      daysSinceLastCheckin: diffDays,
      isCheckinRequired: diffDays > 0
    };
  },

  /**
   * 计算连续签到天数
   * @param {Array} checkinRecords 签到记录数组
   * @returns {number} 连续签到天数
   */
  calculateConsecutiveDays(checkinRecords) {
    if (!checkinRecords || checkinRecords.length === 0) {
      return 0;
    }
    
    // 按日期排序（降序）
    const sortedRecords = [...checkinRecords].sort((a, b) => {
      return new Date(b.checkinDate) - new Date(a.checkinDate);
    });
    
    let consecutiveDays = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < sortedRecords.length; i++) {
      const checkinDate = new Date(sortedRecords[i].checkinDate);
      checkinDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      
      if (checkinDate.getTime() === expectedDate.getTime()) {
        consecutiveDays++;
      } else {
        break;
      }
    }
    
    return consecutiveDays;
  },

  /**
   * 格式化数字，添加千分位
   * @param {number} num 数字
   * @returns {string} 格式化后的数字字符串
   */
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
};

module.exports = dataHelper;
