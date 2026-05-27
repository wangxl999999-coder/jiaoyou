const app = getApp()
const { calculateDistance } = require('../../utils/util.js')
const { mockUsers } = require('../../utils/mockData.js')

Page({
  data: {
    userList: [],
    locationText: '正在定位...',
    distanceFilter: 5,
    distanceFilterText: '5km内',
    genderFilter: 'all',
    genderFilterText: '全部',
    distanceOptions: [
      { label: '1km内', value: 1 },
      { label: '3km内', value: 3 },
      { label: '5km内', value: 5 },
      { label: '10km内', value: 10 },
      { label: '不限', value: 999 }
    ],
    genderOptions: [
      { label: '全部', value: 'all' },
      { label: '男', value: 'male' },
      { label: '女', value: 'female' }
    ],
    showDistancePopup: false,
    showGenderPopup: false
  },

  onLoad() {
    this.getLocation()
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
  },

  getLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const latitude = res.latitude
        const longitude = res.longitude
        app.globalData.location = { latitude, longitude }
        this.setData({ locationText: '定位成功' })
        this.loadNearbyUsers(latitude, longitude)
      },
      fail: () => {
        this.setData({ locationText: '定位失败' })
        const latitude = 39.9042
        const longitude = 116.4074
        this.loadNearbyUsers(latitude, longitude)
      }
    })
  },

  loadNearbyUsers(lat, lon) {
    const { distanceFilter, genderFilter } = this.data
    const userInfo = app.globalData.userInfo

    let userList = mockUsers.filter(user => {
      if (user.id === userInfo.id) return false
      if (genderFilter !== 'all' && user.gender !== genderFilter) return false
      
      const distance = calculateDistance(lat, lon, user.latitude, user.longitude)
      return distance <= distanceFilter
    })

    userList = userList.map(user => {
      const distance = calculateDistance(lat, lon, user.latitude, user.longitude)
      return { ...user, distance, isLiked: false }
    })

    userList.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))

    this.setData({ userList })
  },

  refreshLocation() {
    wx.showLoading({ title: '刷新中...' })
    this.getLocation()
    setTimeout(() => {
      wx.hideLoading()
    }, 1000)
  },

  showDistanceFilter() {
    this.setData({ showDistancePopup: true })
  },

  showGenderFilter() {
    this.setData({ showGenderPopup: true })
  },

  hideFilterPopup() {
    this.setData({
      showDistancePopup: false,
      showGenderPopup: false
    })
  },

  selectDistance(e) {
    const value = e.currentTarget.dataset.value
    const option = this.data.distanceOptions.find(opt => opt.value === value)
    this.setData({
      distanceFilter: value,
      distanceFilterText: option.label,
      showDistancePopup: false
    })
    this.getLocation()
  },

  selectGender(e) {
    const value = e.currentTarget.dataset.value
    const option = this.data.genderOptions.find(opt => opt.value === value)
    this.setData({
      genderFilter: value,
      genderFilterText: option.label,
      showGenderPopup: false
    })
    this.getLocation()
  },

  likeUser(e) {
    const user = e.currentTarget.dataset.user
    const userList = this.data.userList.map(item => {
      if (item.id === user.id) {
        return { ...item, isLiked: !item.isLiked }
      }
      return item
    })
    this.setData({ userList })
    
    const targetUser = userList.find(item => item.id === user.id)
    if (targetUser.isLiked) {
      wx.showToast({ title: '已喜欢', icon: 'success' })
    }
  },

  goUserDetail(e) {
    const user = e.currentTarget.dataset.user
    wx.navigateTo({
      url: `/pages/user-detail/user-detail?userId=${user.id}`
    })
  }
})