const app = getApp()

Page({
  data: {
    phone: '',
    code: '',
    countdown: 0,
    agreed: false,
    canLogin: false
  },

  onLoad() {
    this.checkLoginStatus()
  },

  checkLoginStatus() {
    if (app.globalData.token) {
      this.redirectToNextPage()
    }
  },

  onPhoneInput(e) {
    const phone = e.detail.value
    this.setData({ phone })
    this.checkCanLogin()
  },

  onCodeInput(e) {
    const code = e.detail.value
    this.setData({ code })
    this.checkCanLogin()
  },

  checkCanLogin() {
    const { phone, code, agreed } = this.data
    const canLogin = phone.length === 11 && code.length === 6 && agreed
    this.setData({ canLogin })
  },

  onAgreementChange(e) {
    const agreed = e.detail.value.includes('agree')
    this.setData({ agreed })
    this.checkCanLogin()
  },

  sendCode() {
    const { phone } = this.data
    if (!/^1\d{10}$/.test(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }

    wx.showToast({ title: '验证码已发送', icon: 'success' })
    
    let countdown = 60
    this.setData({ countdown })
    const timer = setInterval(() => {
      countdown--
      if (countdown <= 0) {
        clearInterval(timer)
      }
      this.setData({ countdown })
    }, 1000)
  },

  phoneLogin() {
    const { phone, code, agreed } = this.data
    
    if (!agreed) {
      wx.showToast({ title: '请先同意用户协议', icon: 'none' })
      return
    }

    wx.showLoading({ title: '登录中...' })

    setTimeout(() => {
      wx.hideLoading()
      const userInfo = {
        id: Date.now().toString(),
        phone,
        nickname: '',
        avatar: '',
        gender: '',
        age: 0,
        isAuthenticated: false,
        isProfileComplete: false,
        token: 'mock_token_' + Date.now()
      }

      app.login(userInfo)
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        this.redirectToNextPage()
      }, 1000)
    }, 1000)
  },

  wechatLogin() {
    const { agreed } = this.data
    if (!agreed) {
      wx.showToast({ title: '请先同意用户协议', icon: 'none' })
      return
    }

    wx.showLoading({ title: '登录中...' })

    setTimeout(() => {
      wx.hideLoading()
      const userInfo = {
        id: Date.now().toString(),
        phone: '',
        nickname: '微信用户' + Math.floor(Math.random() * 10000),
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
        gender: '',
        age: 0,
        isAuthenticated: false,
        isProfileComplete: false,
        token: 'mock_token_wechat_' + Date.now()
      }

      app.login(userInfo)
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        this.redirectToNextPage()
      }, 1000)
    }, 1000)
  },

  redirectToNextPage() {
    const userInfo = app.globalData.userInfo
    
    if (!userInfo.isAuthenticated) {
      wx.redirectTo({ url: '/pages/auth/auth' })
    } else if (!userInfo.isProfileComplete) {
      wx.redirectTo({ url: '/pages/profile/profile' })
    } else {
      wx.switchTab({ url: '/pages/home/home' })
    }
  }
})