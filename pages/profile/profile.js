const app = getApp()
const { calculateAge } = require('../../utils/util.js')
const { hobbiesList, educationList, incomeList, cityList } = require('../../utils/mockData.js')

Page({
  data: {
    formData: {
      avatar: '',
      nickname: '',
      gender: '',
      birthday: '',
      height: '',
      weight: '',
      city: '',
      education: '',
      occupation: '',
      income: '',
      photos: [],
      hobbies: [],
      introduction: '',
      preferredAgeMin: '',
      preferredAgeMax: '',
      preferredHeightMin: '',
      preferredHeightMax: '',
      preferredEducation: '',
      preferredIncomeMin: '',
      preferredCity: ''
    },
    age: 0,
    hobbiesList,
    educationList,
    incomeList,
    cityList,
    cityIndex: -1,
    educationIndex: -1,
    incomeIndex: -1,
    preferredEducationIndex: -1,
    preferredIncomeIndex: -1,
    preferredCityIndex: -1
  },

  onLoad() {
    const userInfo = app.globalData.userInfo
    if (userInfo) {
      const formData = { ...this.data.formData }
      if (userInfo.nickname) formData.nickname = userInfo.nickname
      if (userInfo.avatar) formData.avatar = userInfo.avatar
      if (userInfo.gender) formData.gender = userInfo.gender
      if (userInfo.birthday) formData.birthday = userInfo.birthday
      if (userInfo.height) formData.height = userInfo.height
      if (userInfo.weight) formData.weight = userInfo.weight
      if (userInfo.city) formData.city = userInfo.city
      if (userInfo.education) formData.education = userInfo.education
      if (userInfo.occupation) formData.occupation = userInfo.occupation
      if (userInfo.income) formData.income = userInfo.income
      if (userInfo.photos) formData.photos = userInfo.photos
      if (userInfo.hobbies) formData.hobbies = userInfo.hobbies
      if (userInfo.introduction) formData.introduction = userInfo.introduction
      if (userInfo.preferredAgeMin) formData.preferredAgeMin = userInfo.preferredAgeMin
      if (userInfo.preferredAgeMax) formData.preferredAgeMax = userInfo.preferredAgeMax
      if (userInfo.preferredHeightMin) formData.preferredHeightMin = userInfo.preferredHeightMin
      if (userInfo.preferredHeightMax) formData.preferredHeightMax = userInfo.preferredHeightMax
      if (userInfo.preferredEducation) formData.preferredEducation = userInfo.preferredEducation
      if (userInfo.preferredIncomeMin) formData.preferredIncomeMin = userInfo.preferredIncomeMin
      if (userInfo.preferredCity) formData.preferredCity = userInfo.preferredCity

      this.setData({
        formData,
        age: userInfo.birthday ? calculateAge(userInfo.birthday) : 0,
        cityIndex: cityList.indexOf(userInfo.city),
        educationIndex: educationList.indexOf(userInfo.education),
        incomeIndex: incomeList.indexOf(userInfo.income),
        preferredEducationIndex: educationList.indexOf(userInfo.preferredEducation),
        preferredIncomeIndex: incomeList.indexOf(userInfo.preferredIncomeMin),
        preferredCityIndex: cityList.indexOf(userInfo.preferredCity)
      })
    }
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    const formData = { ...this.data.formData, [field]: value }
    this.setData({ formData })
  },

  selectGender(e) {
    const gender = e.currentTarget.dataset.gender
    this.setData({
      'formData.gender': gender
    })
  },

  onBirthdayChange(e) {
    const birthday = e.detail.value
    const age = calculateAge(birthday)
    this.setData({
      'formData.birthday': birthday,
      age
    })
  },

  onCityChange(e) {
    const index = e.detail.value
    this.setData({
      cityIndex: index,
      'formData.city': cityList[index]
    })
  },

  onEducationChange(e) {
    const index = e.detail.value
    this.setData({
      educationIndex: index,
      'formData.education': educationList[index]
    })
  },

  onIncomeChange(e) {
    const index = e.detail.value
    this.setData({
      incomeIndex: index,
      'formData.income': incomeList[index]
    })
  },

  onPreferredEducationChange(e) {
    const index = e.detail.value
    this.setData({
      preferredEducationIndex: index,
      'formData.preferredEducation': educationList[index]
    })
  },

  onPreferredIncomeChange(e) {
    const index = e.detail.value
    this.setData({
      preferredIncomeIndex: index,
      'formData.preferredIncomeMin': incomeList[index]
    })
  },

  onPreferredCityChange(e) {
    const index = e.detail.value
    this.setData({
      preferredCityIndex: index,
      'formData.preferredCity': cityList[index]
    })
  },

  uploadAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          'formData.avatar': res.tempFilePaths[0]
        })
      }
    })
  },

  addPhoto() {
    const maxCount = 9 - this.data.formData.photos.length
    wx.chooseImage({
      count: maxCount,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const photos = [...this.data.formData.photos, ...res.tempFilePaths]
        this.setData({
          'formData.photos': photos
        })
      }
    })
  },

  deletePhoto(e) {
    const index = e.currentTarget.dataset.index
    const photos = [...this.data.formData.photos]
    photos.splice(index, 1)
    this.setData({
      'formData.photos': photos
    })
  },

  previewPhoto(e) {
    const index = e.currentTarget.dataset.index
    wx.previewImage({
      current: this.data.formData.photos[index],
      urls: this.data.formData.photos
    })
  },

  toggleHobby(e) {
    const hobby = e.currentTarget.dataset.hobby
    const hobbies = [...this.data.formData.hobbies]
    const index = hobbies.indexOf(hobby)
    if (index > -1) {
      hobbies.splice(index, 1)
    } else {
      hobbies.push(hobby)
    }
    this.setData({
      'formData.hobbies': hobbies
    })
  },

  submitProfile() {
    const { formData } = this.data

    if (!formData.nickname) {
      wx.showToast({ title: '请输入昵称', icon: 'none' })
      return
    }
    if (!formData.gender) {
      wx.showToast({ title: '请选择性别', icon: 'none' })
      return
    }
    if (!formData.birthday) {
      wx.showToast({ title: '请选择出生日期', icon: 'none' })
      return
    }
    if (!formData.height) {
      wx.showToast({ title: '请输入身高', icon: 'none' })
      return
    }
    if (!formData.city) {
      wx.showToast({ title: '请选择所在城市', icon: 'none' })
      return
    }
    if (!formData.education) {
      wx.showToast({ title: '请选择学历', icon: 'none' })
      return
    }
    if (!formData.occupation) {
      wx.showToast({ title: '请输入职业', icon: 'none' })
      return
    }
    if (formData.photos.length === 0) {
      wx.showToast({ title: '请至少上传一张照片', icon: 'none' })
      return
    }

    wx.showLoading({ title: '保存中...' })

    setTimeout(() => {
      wx.hideLoading()
      
      const userInfo = {
        ...app.globalData.userInfo,
        ...formData,
        age: this.data.age,
        isProfileComplete: true,
        latitude: app.globalData.location?.latitude || 39.9042,
        longitude: app.globalData.location?.longitude || 116.4074
      }

      app.updateUserInfo(userInfo)

      wx.showToast({ title: '保存成功', icon: 'success' })
      
      setTimeout(() => {
        wx.switchTab({ url: '/pages/home/home' })
      }, 1000)
    }, 1500)
  }
})