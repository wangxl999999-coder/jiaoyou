const app = getApp()

Page({
  data: {
    userInfo: {},
    stats: {
      visited: 128,
      liked: 56,
      matched: 12,
      chats: 8
    }
  },

  onLoad() {
    this.loadUserInfo()
  },

  onShow() {
    this.loadUserInfo()
  },

  loadUserInfo() {
    const userInfo = app.globalData.userInfo || {}
    this.setData({ userInfo })
  },

  goEditProfile() {
    wx.navigateTo({ url: '/pages/profile/profile' })
  },

  goAuth() {
    if (!this.data.userInfo.isAuthenticated) {
      wx.navigateTo({ url: '/pages/auth/auth' })
    } else {
      wx.showToast({ title: '已完成实名认证', icon: 'success' })
    }
  },

  goPhotos() {
    wx.showToast({ title: '相册管理', icon: 'none' })
  },

  goSettings() {
    wx.navigateTo({ url: '/pages/settings/settings' })
  },

  goBlacklist() {
    wx.navigateTo({ url: '/pages/settings/settings?tab=blacklist' })
  },

  goPrivacy() {
    wx.navigateTo({ url: '/pages/settings/settings?tab=privacy' })
  },

  goAbout() {
    wx.showModal({
      title: '缘来是你',
      content: '版本 1.0.0\n一款真诚的相亲交友平台',
      showCancel: false
    })
  },

  goHelp() {
    wx.showToast({ title: '帮助与反馈', icon: 'none' })
  },

  logout() {
    wx.showModal({
      title: '确认退出',
      content: '退出后需要重新登录',
      confirmColor: '#ff3b30',
      success: (res) => {
        if (res.confirm) {
          app.logout()
          wx.redirectTo({ url: '/pages/login/login' })
        }
      }
    })
  }
})