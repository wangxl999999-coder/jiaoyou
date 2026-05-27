const app = getApp()
const { mockUsers } = require('../../utils/mockData.js')

Page({
  data: {
    userInfo: {},
    notificationEnabled: true,
    matchNotification: true,
    likeNotification: true,
    showOnline: true,
    showInNearby: true,
    showProfileToAll: true,
    showDistance: true,
    blacklist: [],
    cacheSize: '12.5MB'
  },

  onLoad(options) {
    const userInfo = app.globalData.userInfo || {}
    const blacklist = mockUsers.slice(0, 2)
    this.setData({ userInfo, blacklist })
  },

  toggleNotification(e) {
    this.setData({ notificationEnabled: e.detail.value })
  },

  toggleMatchNotification(e) {
    this.setData({ matchNotification: e.detail.value })
  },

  toggleLikeNotification(e) {
    this.setData({ likeNotification: e.detail.value })
  },

  toggleOnline(e) {
    this.setData({ showOnline: e.detail.value })
  },

  toggleNearby(e) {
    this.setData({ showInNearby: e.detail.value })
  },

  toggleProfileVisibility(e) {
    this.setData({ showProfileToAll: e.detail.value })
  },

  toggleDistance(e) {
    this.setData({ showDistance: e.detail.value })
  },

  unblockUser(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '解除拉黑',
      content: '确定要解除对该用户的拉黑吗？',
      success: (res) => {
        if (res.confirm) {
          const blacklist = this.data.blacklist.filter(item => item.id !== id)
          this.setData({ blacklist })
          wx.showToast({ title: '已解除拉黑', icon: 'success' })
        }
      }
    })
  },

  clearCache() {
    wx.showModal({
      title: '清除缓存',
      content: '确定要清除所有缓存数据吗？',
      confirmColor: '#ff3b30',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '清除中...' })
          setTimeout(() => {
            wx.hideLoading()
            this.setData({ cacheSize: '0MB' })
            wx.showToast({ title: '清除成功', icon: 'success' })
          }, 1000)
        }
      }
    })
  },

  reportProblem() {
    wx.showActionSheet({
      itemList: ['骚扰举报', '虚假资料', '诈骗举报', '其他问题'],
      success: (res) => {
        wx.showToast({ title: '举报已提交', icon: 'success' })
      }
    })
  }
})