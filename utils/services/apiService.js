// API服务类
const config = require('../config/index');
const mockData = require('./mockData');

class ApiService {
  constructor() {
    this.baseUrl = config.api.baseUrl;
    this.mockEnabled = config.mock.enabled;
    this.mockDelay = config.mock.delay;
  }

  /**
   * 发送请求
   * @param {string} endpoint 接口端点
   * @param {Object} options 请求选项
   * @returns {Promise} 请求结果
   */
  async request(endpoint, options = {}) {
    // 如果启用mock数据
    if (this.mockEnabled && mockData[endpoint]) {
      return this.getMockData(endpoint, options);
    }

    // 真实接口调用
    const url = `${this.baseUrl}${config.api.endpoints[endpoint] || endpoint}`;
    const response = await wx.request({
      url,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });

    if (response.statusCode === 200) {
      return response.data;
    } else {
      throw new Error(`API请求失败: ${response.statusCode}`);
    }
  }

  /**
   * 获取mock数据
   * @param {string} endpoint 接口端点
   * @param {Object} options 请求选项
   * @returns {Promise} mock数据
   */
  getMockData(endpoint, options = {}) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockData[endpoint];
        // 如果是函数，调用函数获取数据
        if (typeof data === 'function') {
          resolve(data(options));
        } else {
          resolve(data);
        }
      }, this.mockDelay);
    });
  }

  /**
   * 获取寿命统计数据
   * @param {number} age 用户年龄
   * @returns {Promise} 寿命统计数据
   */
  async getLifespanData(age) {
    return this.request('lifespan', { data: { age } });
  }

  /**
   * 获取历史著名人物数据
   * @param {number} age 用户年龄
   * @returns {Promise} 历史著名人物数据
   */
  async getCelebrities(age) {
    return this.request('celebrities', { data: { age } });
  }

  /**
   * 获取随机推荐菜品
   * @returns {Promise} 菜品推荐数据
   */
  async getFoodRecommendation() {
    return this.request('food');
  }

  /**
   * 提交签到
   * @param {string} userId 用户ID
   * @returns {Promise} 签到结果
   */
  async submitCheckin(userId) {
    return this.request('checkin', {
      method: 'POST',
      data: { userId }
    });
  }

  /**
   * 获取用户信息
   * @param {string} userId 用户ID
   * @returns {Promise} 用户信息
   */
  async getUserInfo(userId) {
    return this.request('user', { data: { userId } });
  }

  /**
   * 管理紧急联系人
   * @param {string} userId 用户ID
   * @param {Array} contacts 联系人列表
   * @param {string} action 操作类型：add, update, delete
   * @returns {Promise} 操作结果
   */
  async manageEmergencyContacts(userId, contacts, action) {
    return this.request('emergency', {
      method: 'POST',
      data: { userId, contacts, action }
    });
  }
}

module.exports = new ApiService();
