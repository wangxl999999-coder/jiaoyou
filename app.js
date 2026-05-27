App({
  globalData: {
    userInfo: null,
    token: null,
    isAuthenticated: false,
    isProfileComplete: false,
    location: null
  },

  onLaunch() {
    this.checkLoginStatus()
    this.getLocation()
    this.initSensitiveWords()
  },

  checkLoginStatus() {
    const token = wx.getStorageSync('token')
    const userInfo = wx.getStorageSync('userInfo')
    if (token && userInfo) {
      this.globalData.token = token
      this.globalData.userInfo = userInfo
      this.globalData.isAuthenticated = userInfo.isAuthenticated || false
      this.globalData.isProfileComplete = userInfo.isProfileComplete || false
    }
  },

  getLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.globalData.location = {
          latitude: res.latitude,
          longitude: res.longitude
        }
      },
      fail: () => {
        console.log('获取位置失败')
      }
    })
  },

  initSensitiveWords() {
    const sensitiveWords = [
      '色情', '赌博', '毒品', '暴力', '诈骗',
      '广告', '推广', '微信', 'qq', '电话',
      '联系方式', '加我', '私聊', '约会', '开房'
    ]
    wx.setStorageSync('sensitiveWords', sensitiveWords)
  },

  filterSensitiveWords(content) {
    const sensitiveWords = wx.getStorageSync('sensitiveWords') || []
    let filtered = content
    sensitiveWords.forEach(word => {
      const regex = new RegExp(word, 'gi')
      filtered = filtered.replace(regex, '*'.repeat(word.length))
    })
    return filtered
  },

  checkSensitiveWords(content) {
    const sensitiveWords = wx.getStorageSync('sensitiveWords') || []
    for (const word of sensitiveWords) {
      if (content.toLowerCase().includes(word.toLowerCase())) {
        return true
      }
    }
    return false
  },

  login(userInfo) {
    this.globalData.userInfo = userInfo
    this.globalData.token = userInfo.token
    wx.setStorageSync('token', userInfo.token)
    wx.setStorageSync('userInfo', userInfo)
  },

  logout() {
    this.globalData.userInfo = null
    this.globalData.token = null
    this.globalData.isAuthenticated = false
    this.globalData.isProfileComplete = false
    wx.removeStorageSync('token')
    wx.removeStorageSync('userInfo')
  },

  updateUserInfo(userInfo) {
    this.globalData.userInfo = { ...this.globalData.userInfo, ...userInfo }
    wx.setStorageSync('userInfo', this.globalData.userInfo)
  }
})