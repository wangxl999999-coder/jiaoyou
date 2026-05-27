const { mockMessages, mockUsers } = require('../../utils/mockData.js')

Page({
  data: {
    currentTab: 'chat',
    messageList: [],
    likeList: [],
    visitedList: [],
    unreadTotal: 0,
    likeCount: 0
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const messageList = mockMessages.map(msg => ({
      ...msg,
      online: Math.random() > 0.5
    }))

    const unreadTotal = messageList.reduce((sum, msg) => sum + msg.unreadCount, 0)

    const likeList = mockUsers.slice(0, 5).map(user => ({
      ...user,
      likeTime: ['刚刚', '5分钟前', '1小时前', '今天', '昨天'][Math.floor(Math.random() * 5)]
    }))

    const visitedList = mockUsers.slice(3, 8).map(user => ({
      ...user,
      visitTime: ['刚刚', '10分钟前', '2小时前', '今天', '昨天'][Math.floor(Math.random() * 5)]
    }))

    this.setData({
      messageList,
      likeList,
      visitedList,
      unreadTotal,
      likeCount: likeList.length
    })
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ currentTab: tab })
  },

  goChat(e) {
    const user = e.currentTarget.dataset.user
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${user.userId}&nickname=${user.nickname}&avatar=${user.avatar}`
    })
  },

  goUserDetail(e) {
    const user = e.currentTarget.dataset.user
    wx.navigateTo({
      url: `/pages/user-detail/user-detail?userId=${user.id}`
    })
  },

  likeBack(e) {
    const user = e.currentTarget.dataset.user
    wx.showToast({ title: '已心动', icon: 'success' })

    if (Math.random() > 0.5) {
      setTimeout(() => {
        wx.showModal({
          title: '🎉 配对成功',
          content: `你和${user.nickname}互相喜欢，是否立即聊天？`,
          confirmText: '去聊天',
          cancelText: '稍后',
          success: (res) => {
            if (res.confirm) {
              wx.navigateTo({
                url: `/pages/chat/chat?userId=${user.id}&nickname=${user.nickname}&avatar=${user.avatar}`
              })
            }
          }
        })
      }, 500)
    }
  },

  goMatch() {
    wx.navigateTo({ url: '/pages/match/match' })
  }
})