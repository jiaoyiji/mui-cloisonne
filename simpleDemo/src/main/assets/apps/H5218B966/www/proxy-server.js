const express = require('express');
const cors = require('cors');
const axios = require('axios');
const multer = require('multer'); // 用于处理文件上传

const app = express();

// 配置CORS（允许前端跨域）
app.use(cors());

// 配置JSON解析（AI接口请求体很小）
app.use(express.json({ limit: '2mb' }));

// 配置multer处理文件上传（限制2MB）
const upload = multer({
  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB上限
  },
  fileFilter: (req, file, cb) => {
    // 只允许图片文件
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('仅支持图片文件'), false);
    }
  }
});

// 临时图片上传接口（返回临时URL）
app.post('/upload-temp', upload.single('image'), (req, res) => {
  try {
    const file = req.file;
    // 将图片转为base64 URL（实际项目可上传到云存储）
    const tempUrl = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
    res.json({ tempImageUrl: tempUrl });
  } catch (error) {
    res.status(500).json({ error: '图片处理失败' });
  }
});

// AI接口代理
app.post('/proxy-ark', async (req, res) => {
  try {
    // 从环境变量获取API密钥（实际部署时用process.env.ARK_API_KEY）
    const arkApiKey = "YOUR_ARK_API_KEY";
    
    // 转发请求到ARK API
    const arkResponse = await axios.post(
      'https://ark.cn-beijing.volces.com/api/v3/images/generations',
      req.body,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${arkApiKey}`
        }
      }
    );
    
    res.send(arkResponse.data);
  } catch (error) {
    console.error('ARK API调用失败:', error);
    res.status(500).json({ error: 'AI生成失败，请重试' });
  }
});

// 启动服务器
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`代理服务器运行在 http://localhost:${PORT}`);
});