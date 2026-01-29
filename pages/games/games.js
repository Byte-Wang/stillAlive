// 活着就打游戏页逻辑

Page({
  data: {},

  onLoad() {
    // 页面加载
  },

  /**
   * 处理游戏点击
   * @param {Object} e 事件对象
   */
  handleGameTap(e) {
    const gameId = e.detail.gameId;
    this.startGame(gameId);
  },

  /**
   * 开始游戏
   * @param {string} gameId 游戏ID
   */
  startGame(gameId) {
    // 根据游戏ID选择不同的游戏
    switch (gameId) {
      case '1024':
        this.showGameToast('1024');
        break;
      case 'gobang':
        this.showGameToast('五子棋');
        break;
      case 'sheep':
        this.showGameToast('羊了个羊');
        break;
      default:
        wx.showToast({
          title: '游戏正在开发中',
          icon: 'none',
          duration: 2000
        });
    }
  },

  /**
   * 显示游戏提示
   * @param {string} gameName 游戏名称
   */
  showGameToast(gameName) {
    wx.showToast({
      title: `${gameName}游戏正在开发中`,
      icon: 'none',
      duration: 2000
    });
  }
});
