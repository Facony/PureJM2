/*!
 * module 2154
 * deps: [2]
 */
export default function __module_2154__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.setNativeExceptionHandler = e.getJSExceptionHandler = e.setJSExceptionHandler = void 0;
var t = r(d[0]),
  o = t.NativeModules.ReactNativeExceptionHandler,
  n = function () {},
  l = function () {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n,
      o = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if ("boolean" != typeof o || "function" != typeof t) return console.log("setJSExceptionHandler is called with wrong argument types.. first argument should be callback function and second argument is optional should be a boolean"), void console.log("Not setting the JS handler .. please fix setJSExceptionHandler call");
    g.ErrorUtils.setGlobalHandler(t);
    var l = console.error;
    console.error = function () {
      var t;
      (t = g.ErrorUtils).reportError.apply(t, arguments), l.apply(void 0, arguments);
    };
  };
e.setJSExceptionHandler = l;
var c = function () {
  return g.ErrorUtils.getGlobalHandler();
};
e.getJSExceptionHandler = c;
var s = function () {
  var l = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n,
    c = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
    s = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  if ("function" != typeof l || "boolean" != typeof c) return console.log("setNativeExceptionHandler is called with wrong argument types.. first argument should be callback function and second argument is optional should be a boolean"), void console.log("Not setting the native handler .. please fix setNativeExceptionHandler call");
  "ios" === t.Platform.OS ? o.setHandlerforNativeException(s, l) : o.setHandlerforNativeException(s, c, l);
};
e.setNativeExceptionHandler = s;
var p = {
  setJSExceptionHandler: l,
  getJSExceptionHandler: c,
  setNativeExceptionHandler: s
};
e.default = p;
}
