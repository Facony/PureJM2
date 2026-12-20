/*!
 * module 555
 * deps: [1,155,156,556,157,159,162,2]
 */
export default function __module_555__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  f = t(r(d[5])),
  s = t(r(d[6])),
  c = r(d[7]);
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = c.NativeModules.RNFBAppModule,
  y = new (function (t) {
    (0, o.default)(R, t);
    var c,
      y,
      h = (c = R, y = v(), function () {
        var t,
          n = (0, s.default)(c);
        if (y) {
          var u = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function R() {
      var t;
      return (0, n.default)(this, R), (t = h.call(this, p)).ready = !1, t;
    }
    return (0, u.default)(R, [{
      key: "addListener",
      value: function (t, n, u) {
        return this.ready || (p.eventsNotifyReady(!0), this.ready = !0), p.eventsAddListener(t), (0, l.default)((0, s.default)(R.prototype), "addListener", this).call(this, "rnfb_" + t, n, u);
      }
    }, {
      key: "removeAllListeners",
      value: function (t) {
        p.eventsRemoveListener(t, !0), (0, l.default)((0, s.default)(R.prototype), "removeAllListeners", this).call(this, "rnfb_" + t);
      }
    }, {
      key: "removeSubscription",
      value: function (t) {
        p.eventsRemoveListener(t.eventType.replace('rnfb_'), !1), (0, l.default)((0, s.default)(R.prototype), "removeSubscription", this).call(this, t);
      }
    }]), R;
  }(c.NativeEventEmitter))();
e.default = y;
}
