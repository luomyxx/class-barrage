javascript
  

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');


const app = express();
app.use(cors());
const server = http.createServer(app);


const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


io.on('connection', (socket) => {
    console.log('有设备连接成功');

    息
    socket.on('new-barrage', (text) => {
        console.log('收到弹幕：', text);
       
        io.emit('new-barrage', text);
    });

    socket.on('disconnect', () => {
        console.log('设备断开连接');
    });
});


const PORT = 3000;
server.listen(PORT, () => {
    console.log(`服务已启动，运行在 http://localhost:${PORT}`);
    console.log('手机访问时，把localhost换成你的电脑IP地址');
});