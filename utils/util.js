const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

const calculateAge = (birthday) => {
  if (!birthday) return 0
  const birthDate = new Date(birthday)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  return age
}

const calculateMatchScore = (user1, user2) => {
  let score = 0
  const maxScore = 100

  if (user1.preferredAgeMin && user1.preferredAgeMax && user2.age) {
    if (user2.age >= user1.preferredAgeMin && user2.age <= user1.preferredAgeMax) {
      score += 20
    }
  }

  if (user1.preferredHeightMin && user1.preferredHeightMax && user2.height) {
    if (user2.height >= user1.preferredHeightMin && user2.height <= user1.preferredHeightMax) {
      score += 20
    }
  }

  if (user1.preferredEducation && user2.education) {
    const educationLevels = ['高中', '大专', '本科', '硕士', '博士']
    const user1Level = educationLevels.indexOf(user1.preferredEducation)
    const user2Level = educationLevels.indexOf(user2.education)
    if (user2Level >= user1Level) {
      score += 15
    }
  }

  if (user1.preferredIncomeMin && user2.income) {
    const incomeLevels = ['5k以下', '5k-10k', '10k-20k', '20k-50k', '50k以上']
    const user1Min = incomeLevels.indexOf(user1.preferredIncomeMin)
    const user2Level = incomeLevels.indexOf(user2.income)
    if (user2Level >= user1Min) {
      score += 15
    }
  }

  if (user1.city && user2.city && user1.city === user2.city) {
    score += 15
  }

  if (user1.hobbies && user2.hobbies) {
    const commonHobbies = user1.hobbies.filter(h => user2.hobbies.includes(h))
    score += Math.min(commonHobbies.length * 3, 15)
  }

  return Math.min(score, maxScore)
}

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371
  const dLat = deg2rad(lat2 - lat1)
  const dLon = deg2rad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  return distance.toFixed(1)
}

const deg2rad = (deg) => {
  return deg * (Math.PI / 180)
}

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

const debounce = (fn, delay = 300) => {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

const throttle = (fn, delay = 300) => {
  let last = 0
  return function(...args) {
    const now = Date.now()
    if (now - last > delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

module.exports = {
  formatTime,
  calculateAge,
  calculateMatchScore,
  calculateDistance,
  generateId,
  debounce,
  throttle
}