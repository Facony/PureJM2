# PureJM2

基于某个已停止维护的漫画阅读应用（上游 v1.8.2，React Native 0.63.2 / Metro 0.59.0）的**社区重建版**。

项目从上游 release 包完整还原了 2,158 个 JS 模块为可独立构建、可读可维护的工程，修复了还原与构建链路中的损坏，并在此基础上完成了业务模块解混淆、现代 JS 整理、大文件拆分、功能裁剪与广告清理。当前 `project/src3` 共注册 **2,177 个模块**，其中 **179 个业务模块**位于 `project/src3/app`，所有模块均可达，业务模块无孤立模块、无缺失依赖、无循环依赖。

**纯研究用途**：本项目不包含任何上游资源（图片、漫画数据），运行时的全部内容均来自应用自身连接的第三方服务，与本项目无关。请自行判断并遵守所在地的法律法规。

> ⚠️ 已知上游服务可能存在不可描述的内容，未成年人请立即关闭。

## 当前状态

- 当前版本：**PureJM2 1.8.3**（2026-12-23）。
- 构建链：`metro bundle → 注入 APK → 签名` 可一键完成；Metro 0.59 的 constant-folding 补丁保存在 `tools/patches/`，`build.js` 每次构建前会校验 metro 版本并自动应用补丁，重新 `npm install` / `npm ci` 后也无需手动替换 `node_modules`。
- 业务源码：`project/src3/app` 已全部解混淆并完成现代 JS 语法统一、变量与模块命名整理、意图注释补充；大型页面与渲染器已拆分为 `_编号` 子目录中的小组件、样式、actions、lifecycle 与 renderer helper。
- 质量检查：接入 Prettier、ESLint、旧语法/重复 helper 扫描和模块依赖分析，统一通过 `npm run qa:all` 执行；QA 工具已在 `package.json` 的 `devDependencies` 与 `package-lock.json` 中固定版本。
- **业务逻辑与稳定性加固**：修复搜索、分类、更多列表、收藏、会员列表、通知等分页与刷新状态问题；补充接口失败、损坏本地缓存、WebView 消息解析、卸载保护等异常处理。
- 依赖精简：`node_modules` 已清理历史多余包，顶层包由 1,047 个减至 629 个，体积约 181.8 MB。
- 安全与隐私：无广告展示、无更新检测、无邀请码弹窗、无年龄确认页；报错与异常引导统一指向项目仓库。

## 特性 / 与上游的差异

### 功能裁剪

- **启动链路精简**：移除年龄确认页、线路选择页顶部广告、选定线路后的 3 秒全屏广告及「確定進入」确认页，选定线路后直达主界面。
- **移除游戏功能**：删除游戏列表、游戏详情、Redux 游戏 slice、底部「遊戲」Tab、首页游戏快捷入口及相关路由、接口与依赖。
- **移除博客功能**：删除博客列表、博客详情、博客卡片、Redux 博客模块、博客接口及首页入口。
- **移除小电影 / 视频 / H動漫功能**：删除视频列表、视频详情、播放组件、Redux 视频模块、底部「小電影」Tab、首页快捷入口及相关路由与接口。
- **搜索选项精简**：移除搜索页「成人A漫 / H動漫 / 小電影」单选区域，搜索固定为漫画搜索。
- **移除禁漫书库专属入口**：删除 `Creator`、`CreatorWork` 专属页面、首页「書庫」快捷入口、分类页「禁漫書庫」按钮，并按标题精确过滤后端下发的「禁漫書庫 / 禁漫书库」首页区块；保留其他首页作品区块与 `CreatorView` 作品详情页。
- **彻底移除广告**：删除 `AdBanner` 占位组件及全部调用点、漫画简介广告位、设置页广告弹窗与「觀看廣告」入口、通知页广告弹窗、论坛回复广告项、全屏广告页、游戏广告页，以及免广告兑换页、J罐 `ad_free` 展示和「開啟無敵」入口。
- **设置页精简**：移除「最新消息 / 查看進版文章」「查看JM公告」「查看網址發布頁」「贊助禁漫」、友站链接与廣告洽詢入口。
- **个人 J罐面板精简**：移除点击头像弹出的邀请码弹窗、二维码角标与邀请码相关状态，头像改为不可点击的普通图片。
- **移除更新检测**：删除版本更新守卫、更新页面、更新路由与 `setting_version` 相关逻辑，应用不再检查或提示版本更新。
- **首页签到弹窗**：移除每日首次进入自动弹出逻辑，保留首页悬浮日历按钮与会员中心手动入口。
- **报错弹窗改造**：移除「找管理员 / 官方网站 / 官方群聊天 / 最新版本」等内容，统一引导用户前往 [Facony/PureJM2](https://github.com/Facony/PureJM2) 查看说明、提交 Issue 或 PR。
- **线路选择页提示**：在线路按钮下方加入免费获取、无更新检测及反售卖提醒公告。

> 以下业务仍保留：JCoin 去码购买、称号 / 勋章购买、J罐 / 充能体系，以及漫画阅读、搜索、分类、排行、收藏、下载、评论、通知和个人中心等核心功能。

### 工程与体验改进

- **解混淆与语义化**：还原模块统一归位到 React / React Native / Vendor / Business 分层；业务模块按导航目标与字符串证据命名，并从旧 Babel/CommonJS 样板迁移为现代 ES class / 函数组件。
- **现代 JS 语法统一**：业务模块中的 `var` 改为 `const/let`，普通回调改为箭头函数，清理 `self`、单字母中转变量和冗余样板，同时保持原有 props、state、Redux key、接口参数与路由不变。
- **大文件拆分**：大型页面与组件拆分为 `_编号` 文件夹下的样式、actions、lifecycle、renderer、弹窗和子组件模块，主文件控制在 500 行以内，并抽出公共 UI helper（Toast、确认弹窗、BottomSheet、深色模式）。
- **样式与布局修复**：首页顶部栏背景恒定显示；首页轮播广告位替换为等高空白条；修复首页推荐区块封面裁切/错位、搜索页白屏、阅读器章节与评论面板空白、收藏/成就回调报错、删除资料夹报错及线路状态作用域问题。
- **网络层修复**：远程配置超时由 3s 放宽至 15s；内置兜底线路更新为现役域名并按原格式（AES-256-ECB）重新加密；接口失败弹窗支持切换线路重试、打开上游漫画网页、打开 GitHub 仓库或不再显示。
- 应用显示名已改为 **PureJM2**，包名保持 `com.jiaohua_browser` 不变。

完整历史记录见 [CHANGELOG.md](./CHANGELOG.md)。

## 目录结构

```
build-release/
├── build.js                  一键构建脚本（metro 打包 → 注入 APK → 签名）
├── inject.py                 bundle 注入 zip 的 python 辅助脚本
├── package.json              构建与 QA 脚本入口
├── project/
│   ├── index.js              打包入口
│   ├── metro.config.js       metro 配置（自定义 resolveRequest + RN polyfills）
│   ├── src2/                 2,158 个上游还原模块（ctx 包装）+ runtime.js + registry.js
│   └── src3/                 按语义重组后的模块结构（当前构建实际使用）
│       ├── app/              业务模块：api / components / pages / redux
│       │   ├── api/          启动配置、接口签名、搜索、线路设置等
│       │   ├── components/   页面组件与 _编号 拆分目录
│       │   ├── pages/        主页面与导航页面
│       │   └── redux/        Redux store
│       ├── react/            React 相关模块
│       ├── react-native/     React Native 0.63.2 模块
│       ├── vendor/           第三方依赖（redux、navigation 等）
│       └── registry.js       全部 2,177 个模块的 import 与依赖注册表
├── node_modules/             构建与 QA 依赖（不提交，可由补丁脚本自动修复 metro）
├── tools/
│   ├── qa/                   Prettier / ESLint / 旧语法扫描 / 依赖分析配置与报告
│   ├── patches/              Metro 0.59 constant-folding 补丁源文件
│   ├── deobfuscate.js        解混淆脚本
│   ├── base.apk              apktool 回编译的基础包（上游资源 + dex + so）
│   ├── decoded/              apktool 反编译产物（重建 base.apk 用）
│   ├── apktool_3.0.3.jar
│   └── debug.keystore        签名 key（storepass/keypass 均为 android）
├── bundle.new.js             最近一次 metro 打包产物（不提交）
└── jiaohua_browser-rebuilt.apk  最终产物（已签名 + aligned，不提交）
```

## 构建前置要求

| 工具 | 说明 |
|---|---|
| Node 16+ | Node 17+ 需设置 `NODE_OPTIONS=--openssl-legacy-provider` |
| Android SDK | 需 `build-tools 30.0.3`（zipalign / apksigner） |
| JDK 11 | apksigner 使用 |
| Java 8+ | apktool 回编译使用 |
| Python 3 | zip 注入脚本使用 |

`build.js` 顶部的 `SDK` / `JDK11` 路径可用环境变量 `ANDROID_SDK` / `JDK11` 覆盖。

## 一键构建

```bash
# Node 17+ 需要 legacy provider（metro 0.59 的 md5 用法）
NODE_OPTIONS=--openssl-legacy-provider node build.js
```

四步：`[1/4] metro bundle → [2/4] apktool 回编译（base.apk 已存在时跳过）→ [3/4] bundle 注入 → [4/4] 签名完成`。  
输出：`build-release/jiaohua_browser-rebuilt.apk`（约 38MB）。
加载 Metro 前，`build.js` 会自动校验 `metro@0.59.0` 并应用 `tools/patches/metro-0.59.0-constant-folding-plugin.js` 补丁，无需手动修改 `node_modules`。

## 质量检查（QA）

```bash
npm run qa:all
```

依次执行：

- `qa:format`：Prettier 检查 `project/src3/app/**/*.js` 格式
- `qa:lint`：ESLint 检查未使用变量、隐式全局、不可达代码与 React Hooks 常见问题
- `qa:legacy`：扫描剩余 `var`、旧 `function(` 回调、CommonJS/Babel 样板与重复 helper
- `qa:deps`：分析 `registry.js` 的可达性、孤立模块、缺失依赖、业务循环依赖、文件头 `deps` 与依赖下标一致性

按需修复格式：

```bash
npm run qa:format:write
```

报告位于 `tools/qa/reports/`（已被 `.gitignore` 忽略）。

## 安装到设备

```bash
adb install -r jiaohua_browser-rebuilt.apk
adb shell am start -n com.jiaohua_browser/.MainActivity
```

**部分国产 ROM（荣耀 / 华为等）注意**：系统管家可能将本应用标记为风险应用。
- 每次重装后的**第一次启动**可能被系统管家强杀
- 需在系统管家 → 病毒查杀 → 加入信任 / 白名单，之后启动正常
- 建议安装后先启动一次触发白名单弹窗，第二次启动再正常使用

## 构建链路要点（踩坑记录）

### metro / 打包层

1. **metro 0.59 constant-folding bug**：`export default function` 包装内的嵌套函数被误判为未引用而删除 → 运行时报 `p is not defined`。补丁文件保存在 `tools/patches/metro-0.59.0-constant-folding-plugin.js`，内容为在 `constant-folding-plugin.js` 末尾导出空 visitor（禁用常量折叠）；`build.js` 在加载 Metro 前会校验版本并自动复制到 `node_modules/metro/src/JSTransformer/worker/constant-folding-plugin.js`，避免安装依赖后补丁丢失。
2. **RN polyfills 必须显式配置**：`serializer.getPolyfills` → `react-native/rn-get-polyfills.js`，否则 bundle 缺 `ErrorUtils` polyfill → 启动即崩。
3. **assetRegistryPath** 需指向 `react-native/Libraries/Image/AssetRegistry`。
4. **自定义 resolveRequest**（metro 0.59 接口）把 bare specifier 解析到本包 `node_modules`。
5. **项目根**：`projectRoot = project/`，`watchFolders` 必须同时包含 `node_modules`。

### 启动链路

6. **还原的 InitializeCore 必须先于应用执行**：原 bundle 尾部入口是 `__r(89); __r(0)` —— 89 = InitializeCore（注册 JSTimers / Networking 等 callable modules + nativeModuleProxy 桥接）。`runtime.js` 的 `start()` 为 `requireModule(89); requireModule(0);`。漏跑 89 的症状：UI 能渲染但所有异步全死（`setTimeout>0` 不触发、fetch 永不回调、AsyncStorage 无效）。
7. **不要 import metro 侧 InitializeCore**：metro 与还原代码各有一个 BatchedBridge，双实例会导致 `global.__fbBatchedBridge` 被后者覆盖、native→JS 回调的 flushedQueue 丢失。

### 提取管线（三类静默损坏，均已修复）

8. **字符串表旋转**：138 个混淆模块的 `_0xNNNN(0xMM)` 查表字符串错位 → 在沙箱中重建旋转状态后解码落盘。
9. **`.current` 属性丢失**：React 渲染器 cursor 判断 `Xn.current === e` 被提取成 `Xn === e` → host context 栈错乱。
10. **`void(expr)` 被折叠为 `undefined`**：AST 清理管线把 `void (x = y)`、`void f()` 语句丢弃表达式只留 `undefined` → Promise polyfill 的 handler 链断裂。880 个模块受影响，已按 AST 从原 bundle 重新生成，全库校验 `checked: 2158 bad: 0`。

### 网络层

11. **远程配置 fetch 超时**：上游 3000ms 在移动网络下极易超时 → 放宽至 15000ms。
12. **内置兜底线路已失效**：上游硬编码的 4 个兜底域名全部死亡。已用现役域名按原格式（AES-256-ECB）重新加密替换；远程配置源仍为权威。
13. **接口失败提示**：请求失败时支持切换线路重试，文案附带接口 key、线路 source、时间与当前版本；普通弹窗提供「網頁 / GitHub / 不再顯示 / 取消」操作，达到最大重试次数后不再显示「重試」。

## 已知限制

- React Native 0.63.2 的 legacy renderer 在部分新设备上偶发渲染异常（上游固有问题）
- 业务模块无循环依赖，但 React Native 内部仍保留 4 组既有循环依赖（不影响 `qa:deps` 与现有功能）
- 未处理上游代码中的其余已知死链（如个别备用配置源）
- 应用不提供更新检测，需自行前往仓库获取新版本

## 免责声明

本项目仅供学习与研究，用于研究 React Native 应用的还原、构建、代码整理与工程化。
- 不分发任何上游受版权保护的内容
- 不提供、不托管任何漫画数据；应用运行时连接的第三方服务与本项目无关
- 上游商标与内容归其权利人所有；若你是权利人并希望本项目下架，请提 issue
- 使用本项目产生的任何后果由使用者自行承担