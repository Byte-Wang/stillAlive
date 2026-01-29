// 首页逻辑
const dateHelper = require('../../utils/helpers/dateHelper');
const dataHelper = require('../../utils/helpers/dataHelper');
const apiService = require('../../utils/services/apiService');

Page({
  data: {
    userInfo: {
      nickname: '测试用户',
      avatarUrl: '',
      birthDate: '1995-01-01',
      lastCheckinDate: '',
      consecutiveDays: 0
    },
    checkinStatus: {
      hasCheckedInToday: false,
      daysSinceLastCheckin: 0,
      isCheckinRequired: true
    },
    livedDays: 0,
    lifespanPercentage: 0
  },

  onLoad() {
    this.initData();
  },

  onShow() {
    this.updateCheckinStatus();
  },

  /**
   * 初始化数据
   */
  async initData() {
    try {
      // 获取用户信息
      const userInfoRes = await apiService.getUserInfo(1);
      if (userInfoRes.success) {
        this.setData({
          userInfo: userInfoRes.data
        });
      }

      // 计算已活天数
      const birthDate = this.data.userInfo.birthDate;
      const livedDays = dateHelper.getLivedDays(birthDate);
      
      // 计算年龄
      const age = dateHelper.getAge(birthDate);
      
      // 计算寿命击败全国用户百分比
      const lifespanPercentage = dataHelper.calculateLifespanPercentage(age);

      this.setData({
        livedDays,
        lifespanPercentage
      });

      // 更新签到状态
      this.updateCheckinStatus();
    } catch (error) {
      console.error('初始化数据失败:', error);
    }
  },

  /**
   * 更新签到状态
   */
  updateCheckinStatus() {
    const lastCheckinDate = this.data.userInfo.lastCheckinDate;
    const checkinStatus = dataHelper.processCheckinStatus(lastCheckinDate);
    this.setData({
      checkinStatus
    });
  },

  /**
   * 处理签到
   */
  async handleCheckin() {
    try {
      // 调用签到接口
      const checkinRes = await apiService.submitCheckin(1);
      if (checkinRes.success) {
        // 更新用户信息
        const updatedUserInfo = {
          ...this.data.userInfo,
          lastCheckinDate: new Date().toISOString(),
          consecutiveDays: checkinRes.data.consecutiveDays
        };

        this.setData({
          userInfo: updatedUserInfo
        });

        // 更新签到状态
        this.updateCheckinStatus();

        // 显示签到成功提示
        wx.showToast({
          title: '签到成功！',
          icon: 'success',
          duration: 2000
        });
      }
    } catch (error) {
      console.error('签到失败:', error);
      wx.showToast({
        title: '签到失败，请重试',
        icon: 'none',
        duration: 2000
      });
    }
  },

  /**
   * 跳转到寿命详情页
   */
  navigateToLifespan() {
    wx.navigateTo({
      url: '/pages/lifespan/lifespan'
    });
  },

  /**
   * 跳转到活着就要吃饭页
   */
  navigateToFood() {
    wx.navigateTo({
      url: '/pages/food/food'
    });
  },

  /**
   * 跳转到活着就打游戏页
   */
  navigateToGames() {
    wx.navigateTo({
      url: '/pages/games/games'
    });
  },

  /**
   * 跳转到个人中心页
   */
  navigateToProfile() {
    wx.navigateTo({
      url: '/pages/profile/profile'
    });
  }
});
