const { educationList, incomeList, cityList } = require('../../utils/mockData.js')

Page({
  data: {
    filterData: {
      ageMin: '',
      ageMax: '',
      heightMin: '',
      heightMax: '',
      education: '',
      income: '',
      city: '',
      verifiedOnly: false,
      hasPhotoOnly: false
    },
    educationList: educationList.slice(1),
    incomeList: incomeList.slice(1),
    cityList: cityList.slice(1)
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`filterData.${field}`]: value
    })
  },

  selectEducation(e) {
    const value = e.currentTarget.dataset.value
    this.setData({
      'filterData.education': this.data.filterData.education === value ? '' : value
    })
  },

  selectIncome(e) {
    const value = e.currentTarget.dataset.value
    this.setData({
      'filterData.income': this.data.filterData.income === value ? '' : value
    })
  },

  selectCity(e) {
    const value = e.currentTarget.dataset.value
    this.setData({
      'filterData.city': this.data.filterData.city === value ? '' : value
    })
  },

  onSwitchChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`filterData.${field}`]: value
    })
  },

  resetFilter() {
    this.setData({
      filterData: {
        ageMin: '',
        ageMax: '',
        heightMin: '',
        heightMax: '',
        education: '',
        income: '',
        city: '',
        verifiedOnly: false,
        hasPhotoOnly: false
      }
    })
    wx.showToast({ title: '已重置', icon: 'success' })
  },

  confirmFilter() {
    const pages = getCurrentPages()
    const prevPage = pages[pages.length - 2]
    if (prevPage && prevPage.applyFilter) {
      prevPage.applyFilter(this.data.filterData)
    }
    wx.showToast({ title: '筛选成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 500)
  }
})