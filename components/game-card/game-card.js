// 游戏卡片组件
Component({
  properties: {
    icon: {
      type: String,
      value: '🎮'
    },
    bgColor: {
      type: String,
      value: '#4CAF50'
    },
    name: {
      type: String,
      value: '游戏'
    },
    description: {
      type: String,
      value: '点击开始游戏'
    },
    gameId: {
      type: String,
      value: ''
    }
  },

  data: {},

  methods: {
    /**
     * 处理游戏点击
     */
    handleGameTap() {
      this.triggerEvent('gameTap', {
        gameId: this.properties.gameId
      }, {});
    }
  }
});
