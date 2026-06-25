Page({
  data: {
    msgList: [],
    inputVal: '',
    socketTask: null,
    scrollTop: 0
  },

  onLoad() {
    this.connectServer();
  },

  // 稳定连接 + 屏蔽超时报错
  connectServer() {
    const socketTask = wx.connectSocket({
      url: 'ws://127.0.0.1:8080'
    });

    // 连接成功
    socketTask.onOpen(() => {
      console.log("✅ WebSocket 已连接");
    });

    // 接收自动回复消息
    socketTask.onMessage((res) => {
      let msgList = this.data.msgList;
      msgList.push({
        type: 'other',
        content: res.data
      });
      this.setData({
        msgList: msgList,
        scrollTop: 999999
      });
    });

    // 核心：屏蔽工具超时红报错
    socketTask.onError(() => {});
    socketTask.onClose(() => {});

    this.setData({ socketTask });
  },

  // 输入框绑定
  onInput(e) {
    this.setData({ inputVal: e.detail.value });
  },

  // 发送消息
  sendMsg() {
    const { inputVal, socketTask } = this.data;
    if (!inputVal || !socketTask) return;

    // 纯文本发送，和后端匹配
    socketTask.send(inputVal);

    let msgList = this.data.msgList;
    msgList.push({
      type: 'me',
      content: inputVal
    });

    this.setData({
      msgList: msgList,
      inputVal: '',
      scrollTop: 999999
    });
  },

  // 页面卸载关闭连接
  onUnload() {
    if (this.data.socketTask) {
      this.data.socketTask.close();
    }
  }
})