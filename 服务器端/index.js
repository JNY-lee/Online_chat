const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('WebSocket 服务已启动\n');
});

const WebSocket = require('ws');
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('✅ 客户端已连接');

  ws.on('message', (message) => {
    const msg = message.toString();
    console.log('📩 收到消息：', msg);
    // 一对一自动回复，只发给当前用户
    ws.send("自动回复");
  });

  ws.on('close', () => {
    console.log('❌ 客户端断开');
  });
});

const port = 8080;
server.listen(port, '0.0.0.0', () => {
  console.log(`🚀 服务启动：ws://127.0.0.1:${port}`);
});