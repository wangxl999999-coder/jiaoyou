const app = getApp()
const { mockChatMessages } = require('../../utils/mockData.js')

Page({
  data: {
    messages: [],
    inputText: '',
    chatAvatar: '',
    myAvatar: '',
    chatName: '',
    scrollToId: '',
    showEmojiPanel: false,
    isRecording: false,
    emojiList: [
      '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
      '🙂', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗',
      '😚', '😙', '🥲', '😋', '😛', '😜', '🤪', '😝',
      '🤑', '🤗', '🤭', '🫢', '🤫', '🤔', '🫡', '🤐',
      '🤨', '😐', '😑', '😶', '🫥', '😏', '😒', '🙄',
      '😬', '🤥', '😌', '😔', '😪', '🤤', '😴', '😷',
      '👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙',
      '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍',
      '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟'
    ]
  },

  onLoad(options) {
    const { userId, nickname, avatar } = options
    
    wx.setNavigationBarTitle({ title: nickname || '聊天' })

    const myAvatar = app.globalData.userInfo?.avatar || ''
    
    this.setData({
      chatAvatar: avatar || '',
      myAvatar,
      chatName: nickname,
      messages: mockChatMessages.map(msg => ({
        ...msg,
        senderId: msg.isSelf ? 'me' : userId
      }))
    })

    this.scrollToBottom()
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value })
  },

  sendMessage() {
    const { inputText, messages } = this.data
    
    if (!inputText.trim()) return

    const appInstance = getApp()
    if (appInstance.checkSensitiveWords(inputText)) {
      wx.showToast({ title: '消息包含敏感内容', icon: 'none' })
      return
    }

    const filteredText = appInstance.filterSensitiveWords(inputText)

    const newMsg = {
      id: Date.now().toString(),
      senderId: 'me',
      type: 'text',
      content: filteredText,
      time: this.getCurrentTime(),
      isSelf: true
    }

    this.setData({
      messages: [...messages, newMsg],
      inputText: '',
      showEmojiPanel: false
    })

    this.scrollToBottom()
    this.simulateReply()
  },

  simulateReply() {
    const replies = [
      '你好呀~',
      '很高兴认识你 😊',
      '我也觉得我们挺合适的',
      '你平时喜欢做什么呢？',
      '周末有空一起出来玩吗？',
      '收到！',
      '哈哈，你好有趣',
      '我也是这么想的',
      '好的呀~',
      '你也是吗？太巧了！'
    ]

    setTimeout(() => {
      const reply = {
        id: Date.now().toString(),
        senderId: 'other',
        type: Math.random() > 0.8 ? 'emoji' : 'text',
        content: replies[Math.floor(Math.random() * replies.length)],
        time: this.getCurrentTime(),
        isSelf: false
      }

      this.setData({
        messages: [...this.data.messages, reply]
      })
      this.scrollToBottom()
    }, 1000 + Math.random() * 2000)
  },

  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const newMsg = {
          id: Date.now().toString(),
          senderId: 'me',
          type: 'image',
          content: res.tempFilePaths[0],
          time: this.getCurrentTime(),
          isSelf: true
        }

        this.setData({
          messages: [...this.data.messages, newMsg]
        })
        this.scrollToBottom()
      }
    })
  },

  startVoice() {
    this.setData({ isRecording: true })
  },

  stopVoice() {
    this.setData({ isRecording: false })
    
    const duration = Math.floor(Math.random() * 10) + 1
    const newMsg = {
      id: Date.now().toString(),
      senderId: 'me',
      type: 'voice',
      content: '',
      duration,
      time: this.getCurrentTime(),
      isSelf: true
    }

    this.setData({
      messages: [...this.data.messages, newMsg]
    })
    this.scrollToBottom()
    this.simulateReply()
  },

  playVoice(e) {
    wx.showToast({ title: '播放语音', icon: 'none' })
  },

  showEmoji() {
    this.setData({ showEmojiPanel: !this.data.showEmojiPanel })
  },

  insertEmoji(e) {
    const emoji = e.currentTarget.dataset.emoji
    this.setData({
      inputText: this.data.inputText + emoji
    })
  },

  previewImage(e) {
    const url = e.currentTarget.dataset.url
    const imageMessages = this.data.messages.filter(m => m.type === 'image')
    wx.previewImage({
      current: url,
      urls: imageMessages.map(m => m.content)
    })
  },

  scrollToBottom() {
    setTimeout(() => {
      const lastIndex = this.data.messages.length - 1
      if (lastIndex >= 0) {
        this.setData({
          scrollToId: `msg-${lastIndex}`
        })
      }
    }, 100)
  },

  getCurrentTime() {
    const now = new Date()
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
  }
})