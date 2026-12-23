# 更新日志（Changelog）

本项目的所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号采用 `上游版本-r修订号` 形式（如 `1.8.2-r1`），表示基于上游 v1.8.2 的第 N 次重建修订。

## [Unreleased]

## [1.8.3] - 2026-12-23

### 变更

- **业务逻辑与稳定性加固**：修复搜索页加载更多页码与刷新状态、分类/更多漫画/收藏/会员/通知列表的分页与已加载状态残留问题；加固线路选择测速失败、全签礼物空数据、创作者作品详情、验证码下载页、收藏标签页与阅读器 WebView 消息解析，补充组件卸载保护、本地历史缓存损坏回退。
- **代码质量清理**：移除 `legacy-syntax` allowlist 中最后一个普通函数回调，当前为 0 active / 0 allowlisted；统一列表失败日志为 `console.error`。
- **首页签到弹窗**：移除每日首次进入自动弹出逻辑，保留首页悬浮日历按钮与会员中心手动入口。
- **发布配置**：应用版本号更新为 **1.8.3**，同步 `package.json`、`package-lock.json`、appMeta 与 Android 打包配置；重新生成基础 APK 并产出 `PureJM2-1.8.3.apk`。

## [1.8.2-r9] - 2026-12-22

### 变更

- **线路选择页公告**：在线路按钮下方加入免费获取、无更新检测及反售卖提醒说明。
- **报错弹窗统一**：移除「找管理员 / 官方网站 / 官方群聊天 / 最新版本」等内容，普通接口错误提供「重試 / 網頁 / GitHub / 不再顯示 / 取消」，达到重试上限时隐藏「重試」；GitHub 引导指向 `https://github.com/Facony/PureJM2`，网页按钮打开上游漫画网页。
- **更新检测彻底关闭**：移除版本更新守卫、更新页面、更新路由与 `setting_version` 逻辑，应用不再检查或提示版本更新。
- **依赖精简与 QA 工具声明**：清理 `node_modules` 中 509 个历史多余包（约 145 MB，顶层包 1,047 → 629），并将 `prettier`、`eslint`、`babel-eslint`、`eslint-plugin-react`、`eslint-plugin-react-hooks` 及 Babel 解析 / 遍历 / 生成 / 类型模块写入 `devDependencies` 并同步 `package-lock.json`，修复全新安装后 QA 工具缺失问题。
- **Metro 补丁自动应用**：将 `metro@0.59.0` 的 `constant-folding-plugin.js` 补丁文件纳入 `tools/patches/`，`build.js` 在加载 Metro 前校验版本并自动复制补丁，避免 `npm install` / `npm ci` 覆盖后重新触发打包错误。
- **业务模块现代 JS 语法统一（第 14~34 批）**：将 `api/`、`components/`、`pages/` 中的 `var` 改为 `const`/`let`，普通 `function` 回调改为箭头函数，移除 `self`/单字母中转变量并简化冗余样板。共处理 43 个模块，其中 8 个较大模块逐文件构建并在真机验证，其余中小模块分批验证；保持原有行为、文案、props/state、Redux key、接口参数与路由不变。
- **大文件拆分与公共逻辑收尾**：新增公共 UI helper `_2158-ui-helper.js`，统一 Toast 参数、确认弹窗、BottomSheet 样式和深色模式判断；将 7 个页面/组件的样式拆为独立模块（`2159`~`2165`），并抽出 `_2240`~`_2267` 的 renderer、actions、lifecycle 等 helper，主文件全部控制在 500 行以内。当前 `project/src3/app` 共 179 个业务 JS 文件，`project/src3` 共 2,177 个注册模块，均可达，0 孤立模块、0 `app` 循环依赖、0 依赖下标问题。
- **代码质量工具链**：新增 Prettier 配置并统一业务模块格式；接入 ESLint（`no-unused-vars`、`no-undef`、`no-implicit-globals`、`no-unreachable`、`react-hooks` 等规则），修复全部基线问题；新增旧语法/重复 helper 扫描脚本 `tools/qa/check-legacy-syntax.cjs` 与模块依赖分析脚本 `tools/qa/analyze-deps.cjs`，统一通过 `npm run qa:all` 执行检查。
- **旧 Babel interop 样板清理与模块元数据同步**：将 5 个 API 模块中约 30 行的内联 `interopRequireWildcard` 逻辑统一为简洁的 React 模块引用方式；同步 41 个业务模块文件头的 `deps` 注释与 `registry.js` 注册依赖。

### 移除

- **设置页公告与赞助入口**：移除「最新消息 / 查看進版文章」「查看JM公告」「查看網址發布頁」「贊助禁漫」、友站链接与廣告洽詢。
- **邀请码弹窗与头像交互**：移除个人 J罐面板点击头像弹出的邀请码弹窗、二维码角标与邀请码状态，头像改为不可点击图片。
- **广告权益残留**：移除免广告兑换页、J罐 `ad_free` 展示与「開啟無敵」入口。
- **年龄确认页**：删除年龄确认页面及路由，进入应用后直接进入线路选择流程。
- **游戏功能**：删除游戏列表、游戏详情、Redux 游戏 slice、底部“遊戲”Tab、首页游戏快捷入口及游戏相关路由、接口与依赖；同步清理设置页和其他入口中的游戏跳转。
- **博客功能**：删除博客列表页、博客详情页、博客卡片、Redux 博客模块及接口，移除首页头部餐具图标入口和博客相关路由。
- **小电影 / 视频 / H動漫功能**：删除视频列表页、视频详情页、视频播放组件、Redux 视频模块、底部“小電影”Tab、首页“小電影”快捷入口，以及 `VideoList`、`VideoView` 路由和相关接口。
- **搜索类型选项**：移除搜索页“成人A漫 / H動漫 / 小電影”单选区域和 `searchSelection` 状态，搜索提交固定为漫画搜索。
- **禁漫书库专属入口与首页区块**：删除 `Creator`、`CreatorWork` 专属页面、首页“書庫”快捷入口、分类页“禁漫書庫”按钮，并按标题精确过滤后端下发的“禁漫書庫 / 禁漫书库”首页区块；保留首页“连载更新、推荐本本、禁漫去码、禁漫汉化组、韩漫更新、其他更新”等作品区块及 `CreatorView` 作品详情页。
- **广告展示组件**：彻底移除 `AdBanner` 占位组件及其全部调用点、漫画简介广告位与广告数据加载、设置页广告弹窗和“觀看廣告”入口、通知页广告弹窗、论坛回复广告项、全屏广告页 `FullScreenAd`、游戏广告页 `GameAd`，以及相关路由、状态、依赖和未使用接口常量。友站链接、免广告权益兑换等广告附属入口也在本轮一并清理。

### 修复

- **搜索页白屏**：补齐 `_2244-search-page-renderer.js` 的 `sortOptions` 导出，修复搜索提交后的白屏。
- **评论页进入异常**：修正 `_1653` 拆分后样式/交互 helper 的依赖下标错位。
- **阅读器章节/评论面板空白**：修正 `_2258-reader-panels-renderer.js` 中 `ChapterListModal` 的依赖指向。
- **收藏/成就回调报错**：将 renderer helper 中残留的 `.bind(this)` 改为 `.bind(ctx)`，修复 `this.setState` 与 `this.state.selected` 访问报错。
- **删除资料夹报错**：修正收藏资料夹操作中当前选中 ID 的读取方式。
- **首页作品区块误删**：恢复 `type === "library"` 共享渲染与作品卡片详情路由，改为只过滤标题为“禁漫書庫/禁漫书库”的区块，避免影响其他首页推荐区块。
- **线路状态索引作用域错误**：修正 `api/_2125-setting.js` 中 `matchedIndex` 的作用域问题。
- **首页推荐区块封面裁切、错位**：恢复顶部 50dp 白色占位 `View` 为独立兄弟节点，修复首页三列及横向推荐区块的测量/裁剪异常。

## [1.8.2-r8] - 2026-12-20 ~ 2026-12-21

### 新增（基线）

- 从上游 release bundle 完整还原 **2,158 个 JS 模块**为可独立构建的工程：按语义重组为 React/Vendor/Business 分层，业务模块按导航目标与字符串证据命名，RN/vendor 模块按官方源码路径归位；提供一键构建脚本（metro 打包 → apktool 回编译 → bundle 注入 → 签名对齐）。
- 修复提取管线的三类静默损坏：138 个混淆模块的字符串查表错位、React 渲染器内部 `.current` 属性访问丢失、`void(expr)` 被错误折叠为 `undefined` 导致 Promise polyfill 断裂；按 AST 从原 bundle 重新生成。
- 修复启动链路与构建兼容：运行时入口先加载 InitializeCore（模块 89）再加载应用入口（模块 0）；修正 metro 0.59 constant-folding 对 `export default function` 包装的误删除。
- 网络层适配：远程配置拉取超时 3s → 15s；更新内置兜底线路域名，并按原包方式重新加密 AES-256-ECB 配置。

### 变更

- `project/src3` 剩余 136 个混淆业务模块全部解混淆，新增可复用脚本 `tools/deobfuscate.js`；将 31 个 `app/components`、`app/pages` 模块从旧 Babel/CommonJS 样板改写为语义化 ES class / 函数组件，统一命名并补充意图注释，保持原有 props、state、接口参数、路由、文案不变。
- 应用显示名由 `JMComic2` 改为 **`PureJM2`**（`res/values/strings.xml`、`res/raw/app.json`、bundle 元数据模块 2157 同步更新，包名 `com.jiaohua_browser` 保持不变）。
- 首页顶部轮播广告（服务端下发，group `top_banners`）替换为与搜索栏等高的 50dp 静态白色条，广告组件不再实例化或发起请求。
- 首页悬浮 header 背景改为恒定深色，移除随滚动渐变的透明背景。
- 主页底部导航中的“遊戲”“小電影”Tab 先停用为占位（后续在 r9 彻底移除）。

### 移除

- 线路选择页顶部广告 banner。
- 选定线路后的 3 秒全屏广告（`FullScreenAd`）及之后的“確定進入”确认页；选定线路后直接进入主界面。
- 横幅类广告全部下线：模块 1629（`ad-banner-webview`）改为恒返回 `null`，19 处调用点的底部/悬浮横幅不再渲染，广告 API 请求也不再发出（后续在 r9 中连同占位组件和调用点彻底移除）。

### 修复

- 修复 `FastImageView` native 启动崩溃（`IllegalArgumentException: Must not be null or empty`）：在 FastImage JS 包装层（模块 730）增加 `_safeUri` 防护，合法 URI 缺失、无有效 scheme 或非法 source 统一替换为 1×1 透明 GIF data-URI，避免 Glide 空 URL 崩溃。
- 修复首页推荐区块封面被裁切、错位：恢复顶部 50dp 白色占位 `View` 为独立兄弟节点，修正 `LargeList` 对 header 高度的测量与裁剪。

[1.8.3]: #
[Unreleased]: https://example.invalid/
[1.8.2-r9]: #
[1.8.2-r8]: #
