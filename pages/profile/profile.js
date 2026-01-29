// 个人中心页逻辑
const apiService = require('../../utils/services/apiService');

Page({
  data: {
    userInfo: {
      nickname: '测试用户',
      avatarUrl: '',
      birthDate: '1995-01-01',
      consecutiveDays: 5
    },
    totalCheckins: 10,
    checkinRate: 80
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
        this.setData({
          userInfo: userInfoRes.data
        });
      }

      // 获取紧急联系人信息
      const emergencyRes = await apiService.manageEmergencyContacts(1);
      if (emergencyRes.success) {
        // 这里可以存储紧急联系人信息
      }
    } catch (error) {
      console.error('初始化数据失败:', error);
    }
  },

  /**
   * 跳转到紧急联系人管理页面
   */
  navigateToEmergency() {
    wx.showToast({
      title: '紧急联系人管理功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 跳转到签到记录页面
   */
  navigateToCheckinRecord() {
    wx.showToast({
      title: '签到记录功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 跳转到设置页面
   */
  navigateToSettings() {
    wx.showToast({
      title: '设置功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 跳转到关于我们页面
   */
  navigateToAbout() {
    wx.showToast({
      title: '关于我们功能开发中',
      icon: 'none',
      duration: 2000
    });
  }
});
