const http = require('http');

// 测试本地API
const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/home/banners',
  method: 'GET'
};

console.log('正在测试API...');

const req = http.request(options, (res) => {
  console.log(`状态码: ${res.statusCode}`);
  console.log('响应头:', res.headers);
  
  res.on('data', (d) => {
    process.stdout.write(d);
  });
  
  res.on('end', () => {
    console.log('\n\nAPI测试完成');
  });
});

req.on('error', (e) => {
  console.error(`请求遇到问题: ${e.message}`);
});

req.end();