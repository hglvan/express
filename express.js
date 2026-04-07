
// 自己给自己颁发证书
// openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem -days 365 -nodes

let express = require('express');
let app = express();
// 👇 新增：引入 https、fs 模块
const https = require('https');
const fs = require('fs');
const path = require('path');

// 👇 新增：读取证书（你只需要把这里换成你的证书）
const options = {
  key: fs.readFileSync(path.join(__dirname, 'key.pem')),    // 私钥
  cert: fs.readFileSync(path.join(__dirname, 'cert.pem'))  // 证书
};


app.use((req, res,next) => {
   console.log('303');
  //  console.log('222',req.method, req.url)
    next();
  //  res.send('6666 Not Found');
})

app.use('/test', (req, res, next) => {
  console.log('预处理');
  next()
//  res.send('1111----真正处理');
});

app.get('/test', (req, res) => {
  console.log('真正处理');
  res.send('真正处理');
});
app.get('/abc', (req, res) => {
     console.log('abc',req.method, req.url)
    res.send('<h1>Hello World!</h1>');
});

app.get('/nba', (req, res,) => {
    res.send('<h1>6666!</h1>');
})
app.use('/static', express.static(path.join(__dirname, 'static')));


app.use((req, res) => {
   console.log('404');
   res.status(900).send('404 Not Found');
})
app.use((err, req, res, next) => {
  // console.error('全局捕获到错误：', err);
  res.status(500).send(`
    <h2>服务器异常</h2>
    <p>${err.message}</p>
  `);
});




// 第一层：兜底捕获未处理的 Promise 错误
// 防止程序直接崩掉退出
// ---------------------------------
process.on('unhandledRejection', (reason, promise) => {
  console.error('222未处理的 Promise 拒绝：', reason)
})
process.on('uncaughtException', (err) => {
  console.error('111未捕获的全局异常：', err)
})

app.listen(8000, () => {
    console.log('Example app listening on port 8000!');
});

// 👇 新增：HTTPS 监听 443 端口
https.createServer(options, app).listen(443, () => {
  console.log('HTTPS 启动在 443 端口!');
});

