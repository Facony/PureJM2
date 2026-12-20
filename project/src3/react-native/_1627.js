/*!
 * module 1627
 * deps: [1,155,156,157,159,162,1626]
 */
export default function __module_1627__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ChineseWithLastDateFooter = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  s = t(r(d[3])),
  u = t(r(d[4])),
  o = t(r(d[5]));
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
var h = function (t) {
  (0, s.default)(v, t);
  var h,
    c,
    T = (h = v, c = f(), function () {
      var t,
        n = (0, o.default)(h);
      if (c) {
        var l = (0, o.default)(this).constructor;
        t = Reflect.construct(n, arguments, l);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function v() {
    return (0, n.default)(this, v), T.apply(this, arguments);
  }
  return (0, l.default)(v, [{
    key: "getText",
    value: function () {
      return "\u6700\u540e\u52a0\u8f7d: ";
    }
  }, {
    key: "getTimeDescription",
    value: function () {
      if (!this.lastTime) return "\u4ece\u672a\u52a0\u8f7d";
      var t = new Date(),
        n = Math.floor((t.getTime() - this.lastTime.getTime()) / 1e3);
      return n < 60 ? n + "\u79d2\u524d" : n < 3600 ? Math.floor(n / 60) + "\u5206\u949f\u524d" : t.getFullYear() === this.lastTime.getFullYear() && t.getMonth() === this.lastTime.getMonth() && t.getDate() === this.lastTime.getDate() ? this.lastTime.getHours() + ":" + this.lastTime.getMinutes() : t.getFullYear() === this.lastTime.getFullYear() ? this.lastTime.getMonth() + 1 + "-" + this.lastTime.getDate() : this.lastTime.getFullYear() + "-" + (this.lastTime.getMonth() + 1) + "-" + this.lastTime.getDate();
    }
  }, {
    key: "getTitle",
    value: function () {
      var t = this.state.status;
      return "dragging" === t || "waiting" === t ? "\u4e0a\u62c9\u52a0\u8f7d\u66f4\u591a" : "draggingEnough" === t ? "\u677e\u5f00\u52a0\u8f7d\u66f4\u591a" : "loading" === t ? "\u6b63\u5728\u52a0\u8f7d\u6570\u636e..." : "draggingCancel" === t ? "\u653e\u5f03\u52a0\u8f7d\u66f4\u591a" : "rebound" === t ? "\u52a0\u8f7d\u5b8c\u6210" : "allLoaded" === t ? "\u5df2\u7ecf\u5230\u5e95\u5566" : void 0;
    }
  }]), v;
}(r(d[6]).WithLastDateFooter);
e.ChineseWithLastDateFooter = h;
}
