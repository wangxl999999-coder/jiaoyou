const app = getApp()
const { calculateMatchScore } = require('../../utils/util.js')
const { mockUsers } = require('../../utils/mockData.js')

Page({
  data: {
    recommendList: [],
    currentIndex: 0,
    swipeStartX: 0,
    swipeStartY: 0,
    swipeDistance: 0,
    swipeDirection: null,
    showMatch: false,
    matchedUser: null,
    myAvatar: '',
    likedUsers: [],
    skippedUsers: []
  },

  onLoad() {
    this.checkAuth()
  },

  onShow() {
    this.checkAuth()
  },

  checkAuth() {
    const userInfo = app.globalData.userInfo
    if (!userInfo || !userInfo.isAuthenticated) {
      wx.redirectTo({ url: '/pages/login/login' })
      return
    }
    if (!userInfo.isProfileComplete) {
      wx.redirectTo({ url: '/pages/profile/profile' })
      return
    }
    this.setData({ myAvatar: userInfo.avatar })
    this.loadRecommendations()
  },

  loadRecommendations() {
    const userInfo = app.globalData.userInfo
    const { likedUsers, skippedUsers } = this.data

    let recommendations = mockUsers.filter(user => {
      if (user.id === userInfo.id) return false
      if (likedUsers.includes(user.id)) return false
      if (skippedUsers.includes(user.id)) return false
      return true
    })

    recommendations = recommendations.map(user => {
      const matchScore = calculateMatchScore(userInfo, user)
      return { ...user, matchScore }
    })

    recommendations.sort((a, b) => b.matchScore - a.matchScore)

    this.setData({
      recommendList: recommendations.slice(0, 10),
      currentIndex: 0
    })
  },

  refreshRecommend() {
    this.setData({
      likedUsers: [],
      skippedUsers: []
    })
    this.loadRecommendations()
    wx.showToast({ title: '已刷新', icon: 'success' })
  },

  onTouchStart(e) {
    this.setData({
      swipeStartX: e.touches[0].clientX,
      swipeStartY: e.touches[0].clientY,
      swipeDistance: 0,
      swipeDirection: null
    })
  },

  onTouchMove(e) {
    const deltaX = e.touches[0].clientX - this.data.swipeStartX
    const deltaY = e.touches[0].clientY - this.data.swipeStartY

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      this.setData({
        swipeDistance: deltaX,
        swipeDirection: deltaX > 0 ? 'right' : 'left'
      })
    }
  },

  onTouchEnd() {
    const { swipeDistance, currentIndex, recommendList } = this.data

    if (swipeDistance > 100) {
      this.swipeRight()
    } else if (swipeDistance < -100) {
      this.swipeLeft()
    } else {
      this.setData({
        swipeDistance: 0,
        swipeDirection: null
      })
    }
  },

  swipeRight() {
    const { currentIndex, recommendList } = this.data
    if (currentIndex >= recommendList.length) return

    const currentUser = recommendList[currentIndex]
    
    const isMatch = Math.random() > 0.5
    
    const likedUsers = [...this.data.likedUsers, currentUser.id]
    this.setData({ likedUsers })

    if (isMatch) {
      this.setData({
        showMatch: true,
        matchedUser: currentUser
      })
    }

    this.nextCard()
  },

  swipeLeft() {
    const { currentIndex, recommendList } = this.data
    if (currentIndex >= recommendList.length) return

    const currentUser = recommendList[currentIndex]
    const skippedUsers = [...this.data.skippedUsers, currentUser.id]
    this.setData({ skippedUsers })

    this.nextCard()
  },

  superLike() {
    const { currentIndex, recommendList } = this.data
    if (currentIndex >= recommendList.length) return

    const currentUser = recommendList[currentIndex]
    
    const likedUsers = [...this.data.likedUsers, currentUser.id]
    this.setData({ 
      likedUsers,
      showMatch: true,
      matchedUser: currentUser
    })

    this.nextCard()
  },

  nextCard() {
    this.setData({
      currentIndex: this.data.currentIndex + 1,
      swipeDistance: 0,
      swipeDirection: null
    })
  },

  closeMatch() {
    this.setData({ showMatch: false })
  },

  goChat() {
    const { matchedUser } = this.data
    this.setData({ showMatch: false })
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${matchedUser.id}&nickname=${matchedUser.nickname}&avatar=${matchedUser.avatar}`
    })
  },

  goFilter() {
    wx.navigateTo({ url: '/pages/filter/filter' })
  }
})