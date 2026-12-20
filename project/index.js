// src3 的模块 89 即 InitializeCore（start() 内 requireModule(89)），不再 import metro 侧副本
import { start, requireModule } from './src3/runtime.js';
import './src3/registry.js';

// ===== 临时调试：全局 JS 错误上报到 adb reverse 服务器（荣耀 logcat 被锁）=====
if (global.ErrorUtils) {
  const prev = global.ErrorUtils.getGlobalHandler();
  global.ErrorUtils.setGlobalHandler((err, isFatal) => {
    const msg = (err && (err.message || String(err))) || 'unknown';
    const stack = (err && err.stack) || '';
    const body = 'FATAL=' + (isFatal ? 1 : 0) + '\nMSG=' + msg + '\nSTACK=' + stack;
    fetch('http://localhost:9999/err', { method: 'POST', body })
      .catch(() => {})
      .then(() => { if (prev) prev(err, isFatal); });
  });
}
// ===========================================================================

// ===== 临时调试：监视 runApplication 的 fabric 标志与渲染路径 =====
const _AppReg = requireModule(356);
const _origRun = _AppReg.runApplication;
_AppReg.runApplication = function (appKey, params) {
  console.log('[DBG] runApplication key=' + appKey + ' props=' + JSON.stringify(params));
  try { return _origRun.call(this, appKey, params); }
  catch (err) { console.log('[DBG] runApp threw: ' + err.message + '\n' + err.stack); throw err; }
};
// 监视 fabric renderer 的 render 是否被调用
try {
  const _fab = requireModule(368);
  if (_fab && _fab.render) {
    const _origRender = _fab.render;
    _fab.render = function (el, tag) {
      console.log('[DBG] FabricRenderer.render tag=' + tag);
      return _origRender.apply(this, arguments);
    };
  }
} catch (e) { console.log('[DBG] fab hook fail: ' + e.message); }
try {
  const _legacy = requireModule(87);
  if (_legacy && _legacy.render) {
    const _origRender2 = _legacy.render;
    _legacy.render = function (el, tag) {
      console.log('[DBG] LegacyRenderer.render tag=' + tag);
      return _origRender2.apply(this, arguments);
    };
  }
} catch (e) { console.log('[DBG] legacy hook fail: ' + e.message); }
// ===========================================================================













// ===== 临时诊断：NETDIAG v12 —— fetch/XHR 分层 =====
console.log('[NETDIAG] v12 begin');
setTimeout(() => {
  try {
    const XHR = require('react-native/Libraries/Network/XMLHttpRequest.js');
    console.log('[NETDIAG] XHR ok');
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://www.cdnutc.club/setting?skipec=1');
    xhr.onload = () => console.log('[NETDIAG] XHR onload status=' + xhr.status + ' len=' + (xhr.responseText || '').length);
    xhr.onerror = (e) => console.log('[NETDIAG] XHR onerror ' + (e && e.message));
    xhr.ontimeout = () => console.log('[NETDIAG] XHR ontimeout');
    xhr.onreadystatechange = () => console.log('[NETDIAG] XHR readyState=' + xhr.readyState + ' status=' + xhr.status);
    xhr.send();
    console.log('[NETDIAG] XHR sent');
  } catch (e) {
    console.log('[NETDIAG] XHR setup err: ' + (e && e.message));
    // 退回 fetch
    fetch('https://www.cdnutc.club/setting?skipec=1').then(r => console.log('[NETDIAG] fetch(fallback) status=' + r.status)).catch(e2 => console.log('[NETDIAG] fetch FAIL ' + (e2 && e2.message)));
  }
}, 2000);
// ===========================================================================

start();
