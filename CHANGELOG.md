# 更新日志（Changelog）

本项目的所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号采用 `上游版本-r修订号` 形式（如 `1.8.2-r1`），表示基于上游 v1.8.2 的第 N 次重建修订。

## [Unreleased]

## [1.8.2-r13] - 2026-12-22

### 变更

- **大文件拆分收尾**：继续将剩余大组件/页面及拆分后的 renderer helper 按职责拆分为独立模块，并同步 `registry.js` 注册、文件头 `deps` 注释与调用方引用。新模块统一放在所属组件的 `_编号` 文件夹内，主要拆出样式、生命周期、交互动作、渲染 helper 和弹层区块（模块 `2209`~`2267`）。涵盖设置/签到/通知、游戏/视频/会员中心、详情/书库/评论、搜索/收藏/成就、博客详情与游戏详情等页面/组件。至此 `project/src3/app` 下全部 JS 文件均控制在 500 行以内（共 246 个文件，注册模块 2268 个），全部可达，0 孤立模块、0 `app` 循环依赖、0 依赖下标问题，`npm run qa:all` 通过。
- **收藏/签到/登录/搜索/视频/游戏/成就/博客详情渲染二次拆分**：新增 `_2240`~`_2267` 一批 helper 模块，将收藏列表弹层、成就筛选栏、博客关联推荐与评论区、游戏相关推荐与广告、搜索帮助/推荐/空结果区块、视频详情关联内容与底部广告、签到日历、登录注册选项、会员 J 罐头部与弹层等从主 renderer 中分离，主文件均降至 500 行以下。

### 修复

- **搜索页白屏**：拆分 `_2108` 搜索页时补齐 `_2244-search-page-renderer.js` 的 `sortOptions` 导出，修复搜索提交后 `Object.values(sortOptions)` 抛错导致的白屏。
- **评论页进入异常**：修正 `_1653` 拆分后样式/交互 helper 的依赖下标错位，恢复评论页挂载逻辑。
- **阅读器章节/评论面板空白**：修正 `_2258-reader-panels-renderer.js` 中 `ChapterListModal` 依赖误指向 `Slider` 的问题，改为模块 `2059`。
- **收藏/成就 Picker 回调报错**：将 renderer helper 中残留的 `.bind(this)` 改为 `.bind(ctx)`，修复 `this.setState is not a function` 与 `this.state.selected` 访问报错。
- **删除资料夹报错**：`_2178-favorite-folder-actions.js` 改为通过 `ctx.state.selected` 读取当前选中的资料夹 ID。

## [1.8.2-r12] - 2026-12-22

### 变更

- **大文件逻辑拆分**：从 3 个页面/组件中抽离可复用逻辑单元为独立模块，并同步
  `registry.js` 依赖、文件头 `deps` 注释与使用方引用：
  - `_2103-ismodalvisible.js`：抽离 `TagList` 标签展开组件至 `_2166-tag-list.js`
  - `_2135-carouselcontainer.js`：抽离轮播/FAQ 渲染 helper 至 `_2167-carousel-renderers.js`
  - `_1919-album-detail-page.js`：抽离会员 FAQ 静态数据至 `_2168-album-faq-list.js`

## [1.8.2-r11] - 2026-12-22

### 变更

- **公共 UI 逻辑抽取**：新增 `app/components/_2158-ui-helper.js`（模块 ID `2158`），
  统一封装 Toast 参数生成、OK/确认弹窗、BottomSheet 容器样式以及深色模式文字/背景样式；
  迁移 19 个模块中重复的 Toast 参数、2 个模块中的 Alert 弹窗、4 个模块中的
  BottomSheet 样式和 13 个模块中的 71 处深色模式样式判断。
- **大文件样式模块拆分**：将 7 个页面/组件的 `StyleSheet.create` 样式迁移为独立模块
  （模块 ID `2159`~`2165`），并同步 `registry.js` 依赖、文件头 `deps` 注释与使用方引用：
  - `_1919-album-detail-page.js`
  - `_2108-statusbar.js`
  - `_2026-coinlist.js`
  - `_2051-creator-work-form.js`
  - `_2052-creator-work-detail-page.js`
  - `_2135-carouselcontainer.js`
  - `_2057-showchapterlist.js`

## [1.8.2-r10] - 2026-12-22

### 变更

- **`project/src3/app` 代码质量工具链**：新增 Prettier 配置并统一 136 个业务模块
  的格式；接入 ESLint（`no-unused-vars`、`no-undef`、`no-implicit-globals`、
  `no-unreachable`、`react-hooks` 等规则），修复全部 21 个基线问题；新增 AST 旧语法/
  重复 helper 扫描脚本 `tools/qa/check-legacy-syntax.cjs` 与模块依赖分析脚本
  `tools/qa/analyze-deps.cjs`，统一通过 `npm run qa:all` 执行检查。
- **旧 Babel interop 样板清理**：将 5 个 API 模块中约 30 行的内联
  `interopRequireWildcard` 命名空间拷贝逻辑统一为简洁的 React 模块引用方式。
- **模块元数据同步**：将 41 个 `app` 模块文件头的 `deps` 注释与 `registry.js`
  注册依赖保持一致（仅同步注释，不改变运行逻辑）。

### 修复

- **线路状态索引作用域错误**：`api/_2125-setting.js` 的 `matchedIndex` 原先在 `for`
  初始化块中声明，循环外返回时会触发引用错误；已将其声明移出循环，修复延迟处于
  中间区间时的线路状态计算。

## [1.8.2-r9] - 2026-12-22

### 变更

- **`project/src3/app` 业务模块现代 JS 语法统一（第 14~34 批）**：继续将
  `api/`、`components/`、`pages/` 中的 `var` 改为 `const`/`let`，普通 `function`
  回调改为箭头函数，移除 `self`/单字母中转变量并简化冗余样板。共处理 43 个模块，
  其中 8 个较大模块（影片详情、部落格详情、章节列表、弹层、收藏列表、分类页、
  金币列表、搜索页等）逐文件构建并在真机启动验证，其余中小模块分批验证；全部通过
  （`BUILD OK`、无 ReactNativeJS / FATAL 日志）。保持原有行为、文案、props/state、
  Redux key、接口参数、路由与广告分组不变。

## [1.8.2-r8] - 2026-12-21

### 变更

- **`project/src3` 全部混淆模块解混淆**：将剩余 136 个处于混淆状态的业务模块
  （`app/components`、`app/api`、`app/pages`、`app/redux`）还原为可读源码，
  包含字符串表解码、常量折叠、代理对象内联、控制流平坦化还原、标识符重命名
  与格式化；新增 `tools/deobfuscate.js` 作为可复用的解混淆脚本。
  处理过程按文件规模分批：13 个较大文件逐个构建并在真机启动验证，其余文件
  分批构建验证，全部 28 个批次均通过（无 JS 报错，线路选择与首页正常渲染）。
- **`project/src3` 页面与组件可读性整理**：将剩余 31 个 `app/components`、
  `app/pages` 业务模块从旧版 Babel/CommonJS 样板改写为语义化 ES class / 函数组件，
  统一变量、方法与组件命名并补充意图注释；保留原有 props、state、接口参数、路由、
  文案及弹窗/广告分组逻辑，未改动第三方库目录。

### 修复

- **首页推荐区块封面被裁切、错位**：`_803-base-screen.js` 整理 `renderHeader` 时，
  误将 50dp 白色顶部占位 `View` 写成父容器，把 `HeaderTopComponent`、Banner 与全部
  首页区块包裹在内，导致 `LargeList` 按 50dp 计算 header 高度并产生测量/裁剪异常。
  已将占位 `View` 恢复为独立兄弟节点，首页三列及横向推荐区块恢复正常。

## [1.8.2-r7] - 2026-12-21

### 移除

- **横幅类广告全部下线**：广告渲染组件（模块 1629，`ad-banner-webview`）内部
  原本就有会员免广告分支——`memberInfo.ad_free && 版本校验 ? null : <广告>`。
  将该条件改为恒返回 `null`，所有 19 处调用点（首页、分类、个人中心、详情页、
  章节列表、通知页、阅读页等 Tab 与二级页面）的底部/悬浮横幅广告一并不再渲染，
  广告 API 请求亦不再发出。仅改动组件内部一行，不触碰任何调用方，封面等
  正常渲染不受影响（src2/src3 同步）。
  - 附注：此前一次尝试直接删除各页面调用点的做法失败（真机上广告依旧、
    漫画封面消失），已回滚；本方案为渲染源头移除，无副作用。

## [1.8.2-r6] - 2026-12-20

### 修复

- **间歇性启动崩溃**（`FastImageView` native 崩溃，`IllegalArgumentException: Must not be
  null or empty`）：当上游服务不稳定时，部分接口返回的数据中图片字段缺失或为空，
  拼接出的图片 URI（如 `img_host + image`）可能为空串或不含有效 scheme。
  该 URI 传入 native 的 `FastImageView` 后，Glide 的 `GlideUrl` 构造函数
  对空 URL 直接抛异常，且发生在主线程 `createView` 阶段，无法捕获，直接崩溃。
  - 根因链路：JS `source.uri` 非空但无 scheme（如 `undefined/album.jpg`）→
    native `ImageSource.computeUri()` 将无 scheme 的字符串当作 drawable 资源名解析 →
    找不到资源时返回 `Uri.EMPTY`（空 URI）→ `FastImageSource` 构造函数只拦截
    `android.resource://` scheme 的空 URI，`res://` / `Uri.EMPTY` 场景漏过 →
    `GlideUrl("")` 抛出异常。
  - 修复：在 FastImage JS 包装层（模块 730，src2/src3 同步）增加
    `_safeUri` 防护——空 URI、无有效 scheme 的 URI、非对象/字符串的非法 source
    一律替换为 1×1 透明 GIF data-URI；`resolveAssetSource` 后仍为空的也做同样兜底。
    保证传入 native 的 URI 永远非空且带合法 scheme，从源头消除此类崩溃。
  - 修复过程含一次自伤回归（残留旧函数调用导致 `ReferenceError`，表现为
    选线路后进入错误弹窗），已一并修正。

## [1.8.2-r5] - 2026-12-20

### 变更

- 应用显示名由 `JMComic2` 改为 **`PureJM2`**（`res/values/strings.xml`、`res/raw/app.json`、
  bundle 内应用元数据模块 2157 同步更新；包名 `com.jiaohua_browser` 保持不变）

## [1.8.2-r4] - 2026-12-20

### 修复

- 首页悬浮 header（logo + 快捷操作图标行）在滚动位置为 0 时背景由透明改为**恒定深色**。
  原版背景色随滚动渐变（`rgba(35,35,35,0) → rgba(35,35,35,1)`，0–200px），
  是为配合原版顶部大尺寸轮播广告设计的；广告移除后该渐变导致进入首页时
  header 看起来「隐形」，下滑一段距离后才显现。

## [1.8.2-r3] - 2026-12-20

### 变更

- 首页顶部轮播广告（服务端下发，group `top_banners`，高度约为屏宽的 62.5%）
  替换为与顶部搜索栏等高（50dp）的静态白色条。广告组件不再实例化、不再发起请求。

## [1.8.2-r2] - 2026-12-20

### 移除

- 线路选择页顶部的广告 banner
- 选定线路后的 3 秒全屏广告（FullScreenAd）
- 全屏广告后的「確定進入」确认页——现在选定线路后直接进入主界面

### 变更

- 主页底部导航中的「遊戲」「小電影」两个 Tab 停用（入口保留、点击不再响应，
  不发起 API 请求；原实现中这两个 Tab 会切换到无内容的空白页）

## [1.8.2-r1] - 2026-12-20

### 新增（基线）

- 从上游 release bundle 完整还原 **2,158 个 JS 模块**为可独立构建的工程：
  - 2158 个模块全部落盘为独立文件，按语义重组为包结构（React/Vendor/Business 分层）
  - 215 个模块依据证据完成语义命名（业务模块按导航目标、字符串证据命名；
    RN/vendor 模块按官方仓库源码路径归位）
- 一键构建脚本（metro 打包 → apktool 回编译 → bundle 注入 → 签名对齐）
- 修复提取管线三类「静默损坏」问题：
  - 138 个混淆模块的字符串查表错位（沙箱内重建旋转状态后解码）
  - React 渲染器内部 `.current` 属性访问在提取时丢失
  - `void(expr)` 表达式被错误折叠为 `undefined`，波及 880 个模块
    （Promise polyfill 的 handler 链断裂）；已按 AST 从原 bundle 重新生成
- 修复启动链路：运行时入口需先加载 InitializeCore（模块 89）再加载应用入口（模块 0），
  否则定时器 / 网络 / AsyncStorage 等异步桥接全部失效
- 修复 metro 0.59 constant-folding 对 `export default function` 包装的误删除
  （已随包内 node_modules 提供补丁）
- 网络层适配：远程配置拉取超时 3s → 15s；内置兜底线路更新为现役域名
  （AES-256-ECB 重新加密，密钥派生方式与原包一致）

### 已验证

- 真机启动、UI 渲染（legacy renderer）、网络/定时器/异步桥接全通
- 远程配置 + 兜底线路 + setting 接口接通；漫画详情页可正常打开

[Unreleased]: https://example.invalid/
[1.8.2-r8]: #
[1.8.2-r7]: #
[1.8.2-r6]: #
[1.8.2-r5]: #
[1.8.2-r4]: #
[1.8.2-r3]: #
[1.8.2-r2]: #
[1.8.2-r1]: #
