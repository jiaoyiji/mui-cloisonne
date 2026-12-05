const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

// 本地密钥配置
const API_KEY = 'YOUR_ARK_API_KEY';
const API_URL = 'https://ark.cn-beijing.volces.com/api/v3/images/generations';
const MODEL = 'doubao-seededit-3-0-i2i-250628';

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Max-Age', '86400'); // 24小时

  if (req.method === 'OPTIONS') {
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, DELETE',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Max-Age': '86400'
    });
    res.end(JSON.stringify({ message: 'CORS preflight request successful' }));
    return;
  }

  // 根路径与 html 页面
  if ((pathname === '/' || pathname === '/ai.html') && req.method === 'GET') {
    serveFile(res, path.join(__dirname, 'ai.html'), 'text/html; charset=utf-8');
  }

  // 静态资源：css / js / images / fonts 等
  else if (req.method === 'GET' && isStaticAsset(pathname)) {
    const filePath = path.join(__dirname, pathname);
    if (!filePath.startsWith(__dirname)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('禁止访问');
      return;
    }
    serveFile(res, filePath, MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream');
  }

  // API端点：生成掐丝珐琅
  else if (pathname === '/api/generate' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const requestData = JSON.parse(body);
        const { image, prompt } = requestData;

        if (!image || !prompt) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: '缺少必要参数' }));
          return;
        }

        // 调用豆包AI API
        callDoubaoAPI(image, prompt)
          .then(result => {
            // 检查API响应是否有错误
            if (result.error) {
              console.error('火山引擎API返回错误:', result.error);
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                error: 'AI生成失败',
                message: result.error.message || '未知错误',
                code: result.error.code || 'Unknown'
              }));
            } else {
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify(result));
            }
          })
          .catch(error => {
            console.error('API调用错误:', error);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
              error: 'AI生成失败',
              message: error.message,
              code: 'NetworkError'
            }));
          });
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '请求参数格式错误' }));
      }
    });
  }

  // 测试端点
  else if (pathname === '/api/test' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      message: '服务器正常响应',
      test_data: {
        image: 'https://example.com/test.jpg',
        description: '这是一个测试响应'
      }
    }));
  }
  
  // 404
  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: '路径不存在' }));
  }
});

// 静态资源类型表
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4'
};

// 判断是否为可放行的静态资源
function isStaticAsset(pathname) {
  const ext = path.extname(pathname).toLowerCase();
  return Object.prototype.hasOwnProperty.call(MIME_TYPES, ext);
}

// 读取文件并返回，失败给 404
function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('文件不存在');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

// 调用豆包AI API函数
function callDoubaoAPI(image, prompt) {
  return new Promise((resolve, reject) => {
    // 检查image参数格式
    let processedImage = image;
    if (image && image.startsWith('data:image/')) {
        // 已转换为Base64
        processedImage = image;
    }
    
    const postData = JSON.stringify({
      model: MODEL,
      prompt: prompt,
      image: processedImage
      // 移除了无效的size参数，由模型自动决定尺寸
    });

    const options = {
      hostname: 'ark.cn-beijing.volces.com',
      path: '/api/v3/images/generations',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          console.log('火山引擎API响应原始数据:', responseData);
          const result = JSON.parse(responseData);
          console.log('火山引擎API响应解析后数据:', JSON.stringify(result, null, 2));
          resolve(result);
        } catch (error) {
          console.error('API响应解析失败:', error);
          console.error('原始响应数据:', responseData);
          reject(new Error('API响应解析失败'));
        }
      });
    });

    req.on('error', (e) => {
      console.error('火山引擎API请求失败:', e);
      reject(e);
    });

    req.write(postData);
    req.end();
  });
}

// 启动服务器
const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`服务器运行在 http://192.168.0.101:${PORT}`);
  console.log(`访问 http://localhost:${PORT} 或 http://192.168.0.101:${PORT} 测试AI掐丝珐琅生成功能`);
});
