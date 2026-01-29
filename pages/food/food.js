// 活着就要吃饭页逻辑
const apiService = require('../../utils/services/apiService');

Page({
  data: {
    foodList: [],
    loading: false
  },

  onLoad() {
    this.getFoodRecommendation();
  },

  /**
   * 获取菜品推荐
   */
  async getFoodRecommendation() {
    try {
      this.setData({ loading: true });
      
      const foodRes = await apiService.getFoodRecommendation();
      if (foodRes.success) {
        this.setData({ foodList: foodRes.data });
      }
    } catch (error) {
      console.error('获取菜品推荐失败:', error);
      wx.showToast({
        title: '获取菜品失败，请重试',
        icon: 'none',
        duration: 2000
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  /**
   * 刷新菜品
   */
  refreshFood() {
    this.getFoodRecommendation();
  }
});
