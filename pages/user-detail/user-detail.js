const { mockUsers } = require('../../utils/mockData.js')
const { calculateMatchScore } = require('../../utils/util.js')
const app = getApp()

Page({
  data: {
    user: {},
    isLiked: false,
    showActionSheet: false
  },

  onLoad(options) {
    const userId = options.userId
    const userInfo = app.globalData.userInfo
    const user = mockUsers.find(u => u.id === userId)
    
    if (user) {
      const matchScore = calculateMatchScore(userInfo, user)
      this.setData({ user: { ...user, matchScore } })
    }
  },

  goBack() {
    wx.navigateBack()
  },

  toggleLike() {
    const isLiked = !this.data.isLiked
    this.setData({ isLiked })
    
    if (isLiked) {
      wx.showToast({ title: '已喜欢', icon: 'success' })
      
      if (Math.random() > 0.5) {
        setTimeout(() => {
          wx.showModal({
            title: '🎉 互相心动',
            content: `你和${this.data.user.nickname}互相喜欢，是否立即打招呼？`,
            confirmText: '去聊天',
            cancelText: '稍后',
            success: (res) => {
              if (res.confirm) {
                this.goChat()
              }
            }
          })
        }, 500)
      }
    }
  },

  goChat() {
    const { user } = this.data
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${user.id}&nickname=${user.nickname}&avatar=${user.avatar}`
    })
  },

  showMoreOptions() {
    this.setData({ showActionSheet: true })
  },

  hideActionSheet() {
    this.setData({ showActionSheet: false })
  },

  reportUser() {
    this.setData({ showActionSheet: false })
    wx.showActionSheet({
      itemList: ['骚扰行为', '虚假资料', '诈骗行为', '不当内容', '其他原因'],
      success: (res) => {
        const reasons = ['骚扰行为', '虚假资料', '诈骗行为', '不当内容', '其他原因']
        wx.showToast({ title: '举报成功', icon: 'success' })
      }
    })
  },

  blockUser() {
    this.setData({ showActionSheet: false })
    wx.showModal({
      title: '确认拉黑',
      content: `拉黑后，${this.data.user.nickname}将无法查看你的资料和给你发消息`,
      confirmColor: '#ff3b30',
      success: (res) => {
        if (res.confirm) {
          const blockedUsers = wx.getStorageSync('blockedUsers') || []
          blockedUsers.push(this.data.user.id)
          wx.setStorageSync('blockedUsers', blockedUsers)
          wx.showToast({ title: '已拉黑', icon: 'success' })
          setTimeout(() => wx.navigateBack(), 1000)
        }
      }
    })
  }
})