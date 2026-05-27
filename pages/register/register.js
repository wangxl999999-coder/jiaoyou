const app = getApp()

Page({
  data: {
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
    gender: '',
    agreed: false,
    canRegister: false,
    countdown: 0
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value })
    this.checkCanRegister()
  },

  onCodeInput(e) {
    this.setData({ code: e.detail.value })
    this.checkCanRegister()
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
    this.checkCanRegister()
  },

  onConfirmPasswordInput(e) {
    this.setData({ confirmPassword: e.detail.value })
    this.checkCanRegister()
  },

  selectGender(e) {
    this.setData({ gender: e.currentTarget.dataset.gender })
    this.checkCanRegister()
  },

  onAgreementChange(e) {
    this.setData({ agreed: e.detail.value.includes('agree') })
    this.checkCanRegister()
  },

  checkCanRegister() {
    const { phone, code, password, confirmPassword, gender, agreed } = this.data
    const canRegister = phone.length === 11 && code.length >= 4 && 
                        password.length >= 6 && password === confirmPassword &&
                        gender && agreed
    this.setData({ canRegister })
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
      if (countdown <= 0) clearInterval(timer)
      this.setData({ countdown })
    }, 1000)
  },

  register() {
    const { phone, password, confirmPassword, gender, agreed } = this.data

    if (!agreed) {
      wx.showToast({ title: '请先同意用户协议', icon: 'none' })
      return
    }

    if (password !== confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' })
      return
    }

    wx.showLoading({ title: '注册中...' })

    setTimeout(() => {
      wx.hideLoading()
      const userInfo = {
        id: Date.now().toString(),
        phone,
        nickname: '',
        avatar: '',
        gender,
        age: 0,
        isAuthenticated: false,
        isProfileComplete: false,
        token: 'mock_token_' + Date.now()
      }

      app.login(userInfo)
      wx.showToast({ title: '注册成功', icon: 'success' })

      setTimeout(() => {
        wx.redirectTo({ url: '/pages/auth/auth' })
      }, 1000)
    }, 1500)
  },

  goLogin() {
    wx.redirectTo({ url: '/pages/login/login' })
  }
})