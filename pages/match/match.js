const app = getApp()
const { mockUsers } = require('../../utils/mockData.js')

Page({
  data: {
    matchList: [],
    myAvatar: ''
  },

  onLoad() {
    const userInfo = app.globalData.userInfo
    this.setData({ myAvatar: userInfo?.avatar || '' })
    this.loadMatchList()
  },

  loadMatchList() {
    const matchList = mockUsers.slice(0, 6).map(user => ({
      ...user,
      matchTime: ['刚刚', '5分钟前', '1小时前', '今天', '昨天', '2天前'][Math.floor(Math.random() * 6)]
    }))
    this.setData({ matchList })
  },

  goChat(e) {
    const user = e.currentTarget.dataset.user
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${user.id}&nickname=${user.nickname}&avatar=${user.avatar}`
    })
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' })
  }
})