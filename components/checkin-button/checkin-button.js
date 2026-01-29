// 签到按钮组件
const dateHelper = require('../../utils/helpers/dateHelper');

Component({
  properties: {
    isCheckedIn: {
      type: Boolean,
      value: false
    },
    lastCheckinDate: {
      type: String,
      value: ''
    }
  },

  data: {
    lastCheckinDesc: ''
  },

  observers: {
    'lastCheckinDate': function(lastCheckinDate) {
      if (lastCheckinDate) {
        this.setData({
          lastCheckinDesc: dateHelper.getRelativeTimeDescription(lastCheckinDate)
        });
      }
    }
  },

  methods: {
    /**
     * 处理签到
     */
    handleCheckin() {
      if (!this.properties.isCheckedIn) {
        this.triggerEvent('checkin', {}, {});
      }
    }
  }
});
