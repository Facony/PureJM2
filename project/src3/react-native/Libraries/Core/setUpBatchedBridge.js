/*!
 * module 168
 * deps: [19,28,125,169,171,173,32,174,137,175,177]
 */
export default function __module_168__(g,r,i,a,m,e,d) {
var n;
if (g.RN$Bridgeless && g.RN$registerCallableModule) n = g.RN$registerCallableModule;else {
  var t = r(d[0]);
  n = function (n, u) {
    return t.registerLazyCallableModule(n, u);
  };
}
n('Systrace', function () {
  return r(d[1]);
}), n('JSTimers', function () {
  return r(d[2]);
}), n('HeapCapture', function () {
  return r(d[3]);
}), n('SamplingProfiler', function () {
  return r(d[4]);
}), n('RCTLog', function () {
  return r(d[5]);
}), n('RCTDeviceEventEmitter', function () {
  return r(d[6]);
}), n('RCTNativeAppEventEmitter', function () {
  return r(d[7]);
}), n('GlobalPerformanceLogger', function () {
  return r(d[8]);
}), n('JSDevSupportModule', function () {
  return r(d[9]);
}), n('HMRClient', function () {
  return r(d[10]);
});

}
