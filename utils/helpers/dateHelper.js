// 日期计算工具类
const dateHelper = {
  /**
   * 计算两个日期之间的天数差
   * @param {Date} startDate 开始日期
   * @param {Date} endDate 结束日期
   * @returns {number} 天数差
   */
  getDaysDiff(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    // 重置时间为00:00:00，只比较日期
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  },

  /**
   * 计算从出生日期到现在的天数
   * @param {Date|string} birthDate 出生日期
   * @returns {number} 已活天数
   */
  getLivedDays(birthDate) {
    return this.getDaysDiff(birthDate, new Date());
  },

  /**
   * 计算年龄
   * @param {Date|string} birthDate 出生日期
   * @returns {number} 年龄
   */
  getAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },

  /**
   * 判断是否是今天
   * @param {Date|string} date 日期
   * @returns {boolean} 是否是今天
   */
  isToday(date) {
    const today = new Date();
    const checkDate = new Date(date);
    return (
      checkDate.getDate() === today.getDate() &&
      checkDate.getMonth() === today.getMonth() &&
      checkDate.getFullYear() === today.getFullYear()
    );
  },

  /**
   * 判断是否是昨天
   * @param {Date|string} date 日期
   * @returns {boolean} 是否是昨天
   */
  isYesterday(date) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const checkDate = new Date(date);
    return (
      checkDate.getDate() === yesterday.getDate() &&
      checkDate.getMonth() === yesterday.getMonth() &&
      checkDate.getFullYear() === yesterday.getFullYear()
    );
  },

  /**
   * 获取相对时间描述
   * @param {Date|string} date 日期
   * @returns {string} 相对时间描述
   */
  getRelativeTimeDescription(date) {
    if (this.isToday(date)) {
      return '今天';
    } else if (this.isYesterday(date)) {
      return '昨天';
    } else {
      const checkDate = new Date(date);
      return `${checkDate.getFullYear()}-${(checkDate.getMonth() + 1).toString().padStart(2, '0')}-${checkDate.getDate().toString().padStart(2, '0')}`;
    }
  },

  /**
   * 格式化日期
   * @param {Date|string} date 日期
   * @param {string} format 格式
   * @returns {string} 格式化后的日期字符串
   */
  formatDate(date, format = 'YYYY-MM-DD') {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    
    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day);
  }
};

module.exports = dateHelper;
