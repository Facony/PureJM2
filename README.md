# PureJM2

基于某个已停止维护的漫画阅读应用（上游 v1.8.2，React Native 0.63.2）的**社区重建版**。
从上游 release 包中完整还原了全部 2,158 个 JS 模块为可独立构建的工程，
修复了还原过程中的各类损坏，并做了一些体验层面的调整。

**纯研究用途**：本项目不包含任何上游资源（图片、漫画数据），运行时的全部内容
均来自应用自身连接的第三方服务，与本项目无关。请自行判断并遵守所在地的法律法规。

> ⚠️ 已知上游服务可能存在不可描述的内容，未成年人请立即关闭。

## 特性 / 与上游的差异

- 启动链路精简：跳过 3 秒全屏广告与「确定进入」确认页，选定线路后直达主界面
- 移除线路选择页顶部广告、首页顶部轮播广告（替换为等高空白条）
- 停用底部导航中内容为空的「游戏」「小电影」两个入口
- 首页顶部栏背景恒定显示（上游在列表顶部时为透明，依赖广告图衬托）
- 网络层修复：远程配置超时放宽至 15s，内置兜底线路更新为现役域名

完整变更历史见 [CHANGELOG.md](./CHANGELOG.md)。

## 目录结构

```
build-release/
├── build.js                  一键构建脚本（metro 打包 → 注入 APK → 签名）
├── inject.py                 bundle 注入 zip 的 python 辅助脚本
├── project/
│   ├── index.js              打包入口
│   ├── metro.config.js       metro 配置（自定义 resolveRequest + RN polyfills）
│   ├── src2/                 2158 个还原模块（ctx 包装）+ runtime.js + registry.js
│   └── src3/                 按语义重组后的模块包结构（构建实际使用的版本）
├── node_modules/             全部 npm 依赖（运行时 + 构建工具链）
├── tools/
│   ├── base.apk              apktool 回编译的基础包（上游资源 + dex + so）
│   ├── decoded/              apktool 反编译产物（重建 base.apk 用）
│   ├── apktool_3.0.3.jar
│   └── debug.keystore        签名 key（storepass/keypass 均为 android）
├── bundle.new.js             最近一次 metro 打包产物
└── jiaohua_browser-rebuilt.apk  最终产物（已签名 + aligned）
```

## 构建前置要求

| 工具 | 说明 |
|---|---|
| Node 16+ | node 17+ 需 `NODE_OPTIONS=--openssl-legacy-provider` |
| Android SDK | 需 `build-tools 30.0.3`（zipalign/apksigner） |
| JDK 11 | apksigner 用 |
| Java 8+ | apktool 回编译用 |
| python 3 | zip 注入脚本 |

`build.js` 顶部的 `SDK` / `JDK11` 路径可用环境变量 `ANDROID_SDK` / `JDK11` 覆盖。

## 一键构建

```bash
# node 17+ 需要 legacy provider（metro 0.59 的 md5 用法）
NODE_OPTIONS=--openssl-legacy-provider node build.js
```

四步：`[1/4] metro bundle → [2/4] apktool 回编译 → [3/4] bundle 注入 → [4/4] 签名完成`。
输出：`build-release/jiaohua_browser-rebuilt.apk`（约 38MB）。

## 安装到设备

```bash
adb install -r jiaohua_browser-rebuilt.apk
adb shell am start -n com.jiaohua_browser/.MainActivity
```

**部分国产 ROM（荣耀/华为等）注意**：系统管家可能将本应用标记为风险应用。
- 每次重装后的**第一次启动**可能被系统管家强杀
- 需在系统管家 → 病毒查杀 → 加入信任/白名单，之后启动正常
- 建议：安装后先启动一次触发白名单弹窗，第二次启动再正常使用

## 构建链路要点（踩坑记录）

### metro / 打包层

1. **metro 0.59 constant-folding bug**：`export default function` 包装内的嵌套函数
   被误判为未引用而删除 → 运行时报 `p is not defined`。
   已 patch `node_modules/metro/src/JSTransformer/worker/constant-folding-plugin.js`
   末尾为 `module.exports = function(){ return { visitor: {} }; }`（本包 node_modules 已含此补丁）。
2. **RN polyfills 必须显式配置**：`serializer.getPolyfills` → `react-native/rn-get-polyfills.js`，
   否则 bundle 缺 `ErrorUtils` polyfill → 启动即崩。
3. **assetRegistryPath** 需指向 `react-native/Libraries/Image/AssetRegistry`。
4. **自定义 resolveRequest**（metro 0.59 接口）把 bare specifier 解析到本包 `node_modules`。
5. **项目根**：projectRoot = `project/`，`watchFolders` 必须同时含 `node_modules`。

### 启动链路

6. **还原的 InitializeCore 必须先于应用执行**：
   原 bundle 尾部入口是 `__r(89); __r(0)` —— 89 = InitializeCore（注册 JSTimers/
   Networking 等 callable modules + nativeModuleProxy 桥接）。runtime.js 的
   `start()` 现为 `requireModule(89); requireModule(0);`。
   漏跑 89 的症状：UI 能渲染但**所有异步全死**（setTimeout>0 不触发、fetch 永不回调、
   AsyncStorage 无效）。
7. **不要 import metro 侧 InitializeCore**：metro 与还原代码各有一个 BatchedBridge，
   双实例会导致 `global.__fbBatchedBridge` 被后者覆盖、native→JS 回调的 flushedQueue 丢失 ——
   症状：顶层注册的 setTimeout 能 fire，回调内新注册的 timer 全部失效。

### 提取管线（三类「静默损坏」，均已修复）

8. **字符串表旋转**：138 个混淆模块的 `_0xNNNN(0xMM)` 查表字符串错位 →
   在沙箱中重建旋转状态后解码落盘。
9. **`.current` 属性丢失**：React 渲染器的 cursor 判断 `Xn.current === e`
   被提取成 `Xn === e` → host context 栈错乱。
10. **`void(expr)` 被折叠为 `undefined`**（波及面最大）：AST 清理管线把
    `void (x = y)`、`void f()` 语句丢弃表达式只留 `undefined` →
    Promise polyfill 的 handler 链断裂。880 个模块受影响，已按 AST
    从原 bundle 重新生成，全库校验 `checked: 2158 bad: 0`。

### 网络层

11. **远程配置 fetch 超时**：上游 3000ms 在移动网络下极易超时 → 放宽至 15000ms。
12. **内置兜底线路已失效**：上游硬编码的 4 个兜底域名全部死亡。
    已用现役域名按原格式（AES-256-ECB）重新加密替换；远程配置源仍为权威。

## 已知限制

- React Native 0.63.2 的 legacy renderer 在部分新设备上偶发渲染异常（上游固有问题）
- 未处理上游代码中的其余已知死链（如个别备用配置源）

## 免责声明

本项目仅供学习与研究，用于研究 React Native 应用的还原与构建工程。
- 不分发任何上游受版权保护的内容
- 不提供、不托管任何漫画数据；应用运行时连接的第三方服务与本项目无关
- 上游商标与内容归其权利人所有；若你是权利人并希望本项目下架，请提 issue
- 使用本项目产生的任何后果由使用者自行承担
