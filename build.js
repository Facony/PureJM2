// 一键构建：metro bundle → 注入 APK → 签名
// 前置要求：
//   1. Android SDK（build-tools 30.0.3 + platform-tools），路径改下方 SDK
//   2. JDK 11（keytool 用），路径改下方 JDK11
//   3. python 3（zip 注入用）
//   4. java（apktool 回编译用；apktool 需要 JDK8+）
//   5. Node 16+（node 17+ 需 NODE_OPTIONS=--openssl-legacy-provider）
// 用法：NODE_OPTIONS=--openssl-legacy-provider node build.js
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// ===== 配置（按需修改）=====
const SDK = process.env.ANDROID_SDK || 'E:/android/sdk';           // Android SDK 路径
const JDK11 = process.env.JDK11 || 'E:/Java/jdk-11.0.33.1+1';      // JDK 11 路径
const APKTOOL_JAR = path.join(__dirname, 'tools', 'apktool_3.0.3.jar');
const KS = path.join(__dirname, 'tools', 'debug.keystore');
// ==========================

const NM = path.join(__dirname, 'node_modules');

async function bundle() {
  const Metro = require(path.join(NM, 'metro'));
  const config = await Metro.loadConfig({ config: path.join(__dirname, 'project', 'metro.config.js') });
  await Metro.runBuild(config, {
    entry: path.join(__dirname, 'project', 'index.js'),
    platform: 'android', dev: false, minify: false,
    out: path.join(__dirname, 'bundle.new.js'),
  });
  console.log('[1/4] metro bundle ok:', (fs.statSync(path.join(__dirname,'bundle.new.js')).size/1024/1024).toFixed(1)+'MB');
}

function assemble() {
  // 基础 APK（资源+dex+so），若不存在则用 apktool 回编译 decoded/
  const baseApk = path.join(__dirname, 'tools', 'base.apk');
  if (!fs.existsSync(baseApk)) {
    const decoded = path.join(__dirname, 'tools', 'decoded');
    if (!fs.existsSync(decoded)) throw new Error('缺少 tools/decoded/（apktool 反编译产物）');
    console.log('[2/4] apktool 回编译资源...');
    execSync(`java -jar "${APKTOOL_JAR}" b "${decoded}" -o "${baseApk}"`, { stdio: 'inherit' });
  } else console.log('[2/4] base.apk 已存在，跳过');
}

function inject() {
  const src = path.join(__dirname, 'tools', 'base.apk');
  const dst = path.join(__dirname, 'app-unsigned.apk');
  const script = path.join(__dirname, 'inject.py');
  const bundleFile = path.join(__dirname, 'bundle.new.js');
  execSync('python "' + script + '" "' + src + '" "' + dst + '" "' + bundleFile + '"', { stdio: 'inherit' });
  console.log('[3/4] bundle 注入完成');
}

function sign() {
  const unsigned = path.join(__dirname, 'app-unsigned.apk');
  const aligned = path.join(__dirname, 'app-aligned.apk');
  const out = path.join(__dirname, 'jiaohua_browser-rebuilt.apk');
  execSync(`${SDK}/build-tools/30.0.3/zipalign.exe -f 4 "${unsigned}" "${aligned}"`, { stdio: 'inherit' });
  execSync(`${SDK}/build-tools/30.0.3/apksigner.bat sign --ks "${KS}" --ks-pass pass:android --key-pass pass:android --out "${out}" "${aligned}"`, { stdio: 'inherit' });
  console.log('[4/4] 签名完成 →', out);
}

bundle().then(assemble).then(inject).then(sign).catch(e => { console.error('FAIL:', e.message.slice(0, 400)); process.exit(1); });
