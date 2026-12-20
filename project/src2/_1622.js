/*!
 * module 1622
 * deps: [1,155,156,157,159,162,1606]
 */
export default function __module_1622__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ChineseNormalHeader = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  f = t(r(d[5]));
function c() {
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
  (0, l.default)(v, t);
  var s,
    h,
    p = (s = v, h = c(), function () {
      var t,
        n = (0, f.default)(s);
      if (h) {
        var u = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function v() {
    return (0, n.default)(this, v), p.apply(this, arguments);
  }
  return (0, u.default)(v, [{
    key: "getTitle",
    value: function () {
      var t = this.state.status;
      return "pulling" === t || "waiting" === t ? "\u4e0b\u62c9\u53ef\u4ee5\u5237\u65b0" : "pullingEnough" === t ? "\u677e\u5f00\u7acb\u5373\u5237\u65b0" : "refreshing" === t ? "\u6b63\u5728\u5237\u65b0\u6570\u636e\u4e2d..." : "pullingCancel" === t ? "\u653e\u5f03\u5237\u65b0" : "rebound" === t ? "\u5237\u65b0\u5b8c\u6210" : void 0;
    }
  }]), v;
}(r(d[6]).NormalHeader);
e.ChineseNormalHeader = s;
}
