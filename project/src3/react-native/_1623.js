/*!
 * module 1623
 * deps: [1,155,156,157,159,162,1609]
 */
export default function __module_1623__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ChineseNormalFooter = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5]));
function f() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var s = function (t) {
  (0, u.default)(p, t);
  var s,
    v,
    h = (s = p, v = f(), function () {
      var t,
        n = (0, c.default)(s);
      if (v) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function p() {
    return (0, n.default)(this, p), h.apply(this, arguments);
  }
  return (0, o.default)(p, [{
    key: "getTitle",
    value: function () {
      var t = this.state.status;
      return "dragging" === t || "waiting" === t ? "\u4e0a\u62c9\u52a0\u8f7d\u66f4\u591a" : "draggingEnough" === t ? "\u677e\u5f00\u52a0\u8f7d\u66f4\u591a" : "loading" === t ? "\u6b63\u5728\u52a0\u8f7d\u6570\u636e..." : "draggingCancel" === t ? "\u653e\u5f03\u52a0\u8f7d\u66f4\u591a" : "rebound" === t ? "\u52a0\u8f7d\u5b8c\u6210" : "allLoaded" === t ? "\u5df2\u7ecf\u5230\u5e95\u5566" : void 0;
    }
  }]), p;
}(r(d[6]).NormalFooter);
e.ChineseNormalFooter = s;
}
