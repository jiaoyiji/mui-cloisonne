<div align="center">

<img src="simpleDemo/src/main/res/drawable/icon.png" width="120" alt="拾遗">

<h1>拾遗</h1>

<p><b>掐丝珐琅主题的 Android 应用。含 AI 问答、纹样模拟器、3D 展馆、社区与养成五个模块，前端 HTML5 + MUI，通过 DCloud 5+ 离线壳打包成 APK。</b></p>

<img src="https://img.shields.io/badge/platform-Android%205.0%2B-3DDC84?style=flat-square&logo=android&logoColor=white">
<img src="https://img.shields.io/badge/stack-HTML5%20%2B%20MUI%20%2B%20Canvas-748B76?style=flat-square">
<img src="https://img.shields.io/badge/minSdk-21-blue?style=flat-square">
<img src="https://img.shields.io/badge/version-1.1-orange?style=flat-square">

</div>

> 个人作品。前端代码约 11,000 行，打包产物 232 MB。

<div align="center">

<img src="docs/screenshots/home.png" width="31%" alt="首页">
<img src="docs/screenshots/garden.png" width="31%" alt="种树">

<sub>首页 · 种树</sub>

</div>

## 功能

- **AI 问答**：三个 Tab 共用一页 —— 知识问答（流式对话，提示词限定珐琅领域）、图片生成（SeedEdit 3.0 图生图，照片转珐琅风格）、作品评鉴（模型先判断是否珐琅，再分维度点评）。
- **纹样模拟器**：Canvas 2D 复刻掐丝与点蓝两道工序，18 种纹样、3 档难度、2 套调色盘，作品存本地相册。
- **3D 展馆**：基于开源 3D 轮播模板二次开发，7 件作品绕轴排布，可拖拽旋转、自动巡航。
- **社区**：笔记发布（标题 + 正文 + 图片），点赞、评论、转发计数。
- **养成**：浇水施肥累计水滴与化肥，兑换匠心值，多套季节背景。
- **内容页**：历史脉络、传承人、4 段工序教学视频、活动报名、商城下单与订单审核。

## 技术栈

| 层 | 选型 |
|---|---|
| 页面 | HTML5 + CSS3（Flex / Grid / `transform-style: preserve-3d`） |
| UI | MUI 3.x（`mui.min.js` 121 KB）+ jQuery 3.x（88 KB） |
| 绘图 | Canvas 2D（`drawing` / `coloring` / `final` 三画布流水线） |
| 原生桥 | DCloud 5+ Runtime（`plus.webview` / `plus.storage` / `plus.nativeUI`） |
| 大模型 | 火山方舟 ARK（豆包 Seed 1.6 对话 + SeedEdit 3.0 图生图） |
| 打包 | Gradle 6.5 + AGP 4.1.1，compileSdk 30 / minSdk 21 / targetSdk 28 |

三个实现细节：

**点蓝填色**用 `isPointInPath` 判定点击落在哪个封闭路径，再对整条路径填色，不逐像素刷，快速点击不漏填不溢色。

**Tab 容器**不用 MUI 的 `tab-webview`，手动 `plus.webview.create()` 造子页常驻，切换只做显示隐藏，四个 Tab 不重载不丢状态；浏览器里降级成 `<iframe>`。

```js
let page = plus.webview.getWebviewById(id);
if (!page) {
  page = plus.webview.create(url, id, { top: '0px', bottom: '50px', scalable: false });
  document.getElementById('contentContainer').appendChild(page);
}
page.show('fade-in', 300);
```

**3D 展馆**用的是开源 3D 轮播模板（纯 CSS 3D，未引入 Three.js），按项目素材替换了图片、调整了尺寸与拖拽手感，并接入匠心值奖励逻辑。模板核心是 `rotateY(i * 360/n) + translateZ(radius)` 摆位，`touchmove` 映射成 `rotateX` / `rotateY`。

## 快速开始

### 环境要求

Android Studio（自带 JRE 11 可满足 Gradle 6.5 + AGP 4.1.1，JDK 17/21 不行）、HBuilderX（生成 5+ 的 `appkey`，对应 `AndroidManifest.xml` 里的 `dcloud_appkey`）。

### 克隆

视频、GIF 与 aar 走 Git LFS（约 177 MB），图片不走 LFS，直接由 GitHub 托管。

```bash
git lfs install
git clone https://github.com/<YOUR_NAME>/mui-cloisonne.git
cd mui-cloisonne
git lfs pull     # 克隆时跳过 LFS 则必须补这一步
```

没装 LFS 会拿到一百多字节的指针文本，**构建会在 `checkDebugDuplicateClasses` 阶段直接失败**，报 `zip END header not found`（`build.gradle` 把 `libs/` 下的 aar 作为依赖，指针文件不是有效 zip）。务必先 `git lfs pull` 再构建。

### 浏览器预览

```bash
cd simpleDemo/src/main/assets/apps/H5218B966/www
python -m http.server 8080
# 打开 http://localhost:8080/load.html
```

`plus` 不存在时 `index.html` 自动走 iframe 分支，四个 Tab 正常切换；AI 页面能开但发不出请求，需另起代理（见下）。

### 真机运行

Android Studio 打开根目录，直接 `Run 'simpleDemo'`。首次同步拉 30 MB aar 与 AndroidX 依赖，走阿里云镜像。

改 `www/` 下的文件不必重编 Java，但必须重新 build APK，资源是打进 `assets` 的。

### 构建 APK

```bash
./gradlew :simpleDemo:assembleRelease
# 产物 simpleDemo/build/outputs/apk/release/simpleDemo-release.apk
```

`assets` 约 200 MB，`compressDebugAssets` 需要较大堆内存，`gradle.properties` 已设 `-Xmx4096m`。

## 配置密钥

代码中的密钥已替换为 `YOUR_ARK_API_KEY` 占位符。需填写的三处：

| 文件 | 行 | 常量 |
|---|---|---|
| `ai.html` | 1630 / 2085 / 2279 / 2564 | `DOUBAO_API_KEY`、`ARK_API_KEY` |
| `doubao-api.js` | 8 | `API_KEY` |
| `proxy-server.js` | 45 | `arkApiKey` |

密钥在[火山引擎方舟控制台](https://console.volcengine.com/ark)创建。`ai.html` 直连方舟会被 CORS 拦，需要本地起一个服务。两个服务任选其一，端点均已与前端对齐：

```bash
# 方案 A：零依赖，只用 Node 内置模块
node doubao-api.js      # 监听 3000，托管 ai.html 及其 css/js/images

# 方案 B：Express 版，额外支持 multipart 上传
npm i express cors axios multer
node proxy-server.js    # 监听 3000，静态资源由 express.static 托管
```

两者都提供前端需要的 `/api/test`（健康检查）与 `/api/generate`（生图）。起来后 `ai.html` 的多地址探测会自动找到它；真机调试时手机与电脑需在同一局域网。

服务与前端契约（已实测）：

| 端点 | 方法 | 用途 |
|---|---|---|
| `/api/test` | GET | 健康检查，前端据此判断该地址可用再发正式请求 |
| `/api/generate` | POST | 接收 `{image, prompt}`，返回方舟 `images/generations` 原始响应 |

密钥请在服务端配置（`proxy-server.js` 支持 `ARK_API_KEY` 环境变量），不要提交进仓库。

## 签名

签名信息从根目录 `local.properties` 读取，该文件被 `.gitignore` 排除。首次打包前追加四行：

```properties
RELEASE_STORE_FILE=test.jks
RELEASE_STORE_PASSWORD=你的storePassword
RELEASE_KEY_ALIAS=key0
RELEASE_KEY_PASSWORD=你的keyPassword
```

四项齐全且 keystore 存在才启用，缺失时 release 变体退回未签名，不会构建失败。

```bash
keytool -genkeypair -v -keystore simpleDemo/test.jks -alias key0 \
        -keyalg RSA -keysize 2048 -validity 10000
```

## 项目结构

```
HBuilder-Integrate-AS/
├── build.gradle                    # 根构建脚本（阿里云 Maven 镜像）
├── gradle/wrapper/                 # Gradle 6.5（腾讯云镜像）
└── simpleDemo/
    ├── build.gradle                # 模块配置：签名、SDK 版本、依赖
    ├── libs/                       # 5 个 aar，共 30.7 MB
    └── src/main/
        ├── AndroidManifest.xml     # 单 Activity：io.dcloud.PandoraEntry
        ├── res/                    # icon / splash / strings
        └── assets/
            ├── data/               # dcloud_control.xml（appid 绑定）
            └── apps/H5218B966/www/ # 前端源码
                ├── load.html           # 引导页
                ├── register.html       # 登录注册
                ├── index.html          # Tab 容器
                ├── ai.html             # AI 三合一（2654 行）
                ├── huihua.html         # 纹样模拟器（2847 行）
                ├── detailpage.html     # 商城 / 订单
                ├── sonPage/
                │   ├── first.html      # 首页（1311 行）
                │   ├── tree.html       # 养成（1215 行）
                │   ├── tribe.html      # 社区（590 行）
                │   ├── mine.html       # 我的（475 行）
                │   ├── history.html    # 历史记忆
                │   ├── inheritors.html # 传承之人
                │   ├── teach.html      # 视频教程
                │   └── cuan.html       # 3D 展馆
                ├── css/                # MUI + 5 个自定义样式表
                ├── js/                 # MUI + jQuery + 工具脚本
                ├── images/             # 180 张图 + 5 段视频 + 12 个 GIF
                └── manifest.json       # appid H5218B966，launch_path load.html
```

<div align="center">
<sub>个人作品 · 2025</sub>
</div>
