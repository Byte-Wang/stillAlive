// 寿命详情页逻辑
const dateHelper = require('../../utils/helpers/dateHelper');
const dataHelper = require('../../utils/helpers/dataHelper');
const apiService = require('../../utils/services/apiService');

Page({
  data: {
    livedDays: 0,
    age: 0,
    remainingDays: 0,
    lifespanPercentage: 0,
    celebrities: []
  },

  onLoad() {
    this.initData();
  },

  /**
   * 初始化数据
   */
  async initData() {
    try {
      // 获取用户信息
      const userInfoRes = await apiService.getUserInfo(1);
      if (userInfoRes.success) {
        const birthDate = userInfoRes.data.birthDate;
        
        // 计算已活天数
        const livedDays = dateHelper.getLivedDays(birthDate);
        
        // 计算年龄
        const age = dateHelper.getAge(birthDate);
        
        // 计算寿命击败全国用户百分比
        const lifespanPercentage = dataHelper.calculateLifespanPercentage(age);

        // 获取寿命统计数据
        const lifespanRes = await apiService.getLifespanData(age);
        let remainingDays = 0;
        if (lifespanRes.success) {
          remainingDays = lifespanRes.data.remainingDays;
        }

        // 获取历史著名人物数据
        const celebritiesRes = await apiService.getCelebrities(age);
        let celebrities = [];
        if (celebritiesRes.success) {
          celebrities = celebritiesRes.data;
        }

        this.setData({
          livedDays,
          age,
          remainingDays,
          lifespanPercentage,
          celebrities
        });
      }
    } catch (error) {
      console.error('初始化数据失败:', error);
    }
  }
});
