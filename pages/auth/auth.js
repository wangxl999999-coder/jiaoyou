const app = getApp()

Page({
  data: {
    currentStep: 1,
    realName: '',
    idCard: '',
    idCardFront: '',
    idCardBack: '',
    facePhoto: '',
    canSubmitStep1: false
  },

  onLoad() {
    const userInfo = app.globalData.userInfo
    if (userInfo && userInfo.isAuthenticated) {
      wx.redirectTo({ url: '/pages/profile/profile' })
    }
  },

  onNameInput(e) {
    const realName = e.detail.value
    this.setData({ realName })
    this.checkCanSubmitStep1()
  },

  onIdCardInput(e) {
    const idCard = e.detail.value
    this.setData({ idCard })
    this.checkCanSubmitStep1()
  },

  checkCanSubmitStep1() {
    const { realName, idCard, idCardFront, idCardBack } = this.data
    const canSubmit = realName.length >= 2 && 
                      /^\d{17}[\dXx]$/.test(idCard) && 
                      idCardFront && 
                      idCardBack
    this.setData({ canSubmitStep1: canSubmit })
  },

  uploadIdCardFront() {
    this.uploadImage('idCardFront')
  },

  uploadIdCardBack() {
    this.uploadImage('idCardBack')
  },

  uploadImage(field) {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ [field]: res.tempFilePaths[0] })
        this.checkCanSubmitStep1()
      }
    })
  },

  nextStep() {
    if (!this.data.canSubmitStep1) {
      wx.showToast({ title: '请完善身份证信息', icon: 'none' })
      return
    }
    this.setData({ currentStep: 2 })
  },

  startFaceVerify() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['camera'],
      camera: 'front',
      success: (res) => {
        this.setData({ facePhoto: res.tempFiles[0].tempFilePath })
        wx.showLoading({ title: '人脸识别中...' })
        setTimeout(() => {
          wx.hideLoading()
          wx.showToast({ title: '人脸检测成功', icon: 'success' })
        }, 1500)
      }
    })
  },

  submitAuth() {
    if (!this.data.facePhoto) {
      wx.showToast({ title: '请先完成人脸识别', icon: 'none' })
      return
    }

    wx.showLoading({ title: '审核中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      app.updateUserInfo({
        realName: this.data.realName,
        idCard: this.data.idCard,
        isAuthenticated: true
      })

      this.setData({ currentStep: 3 })
      wx.showToast({ title: '认证成功', icon: 'success' })
    }, 2000)
  },

  goToProfile() {
    wx.redirectTo({ url: '/pages/profile/profile' })
  }
})