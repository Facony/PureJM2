/*!
 * module 780
 * deps: [1,155,156,556,157,159,162,58,2,746,758,781,227,783,745]
 */
export default function __module_780__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createOrReusePropsNode = function (t, n, u) {
  t.style && (t = (0, s.default)({}, t, {
    style: (0, p.createOrReuseStyleNode)(t.style, u && u._props.style)
  }));
  var l = R(t);
  if (u && (0, w.default)(l, u._config)) return u;
  return new b(t, l, n);
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  _ = r(d[8]),
  v = t(r(d[9])),
  h = t(r(d[10])),
  p = r(d[11]),
  y = t(r(d[12])),
  w = t(r(d[13])),
  V = r(d[14]);
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function R(t) {
  var n = {};
  for (var u in t) {
    var l = t[u];
    l instanceof v.default && !(l instanceof h.default) && (n[u] = l.__nodeID);
  }
  return n;
}
var b = function (t) {
  (0, o.default)(R, t);
  var s,
    p,
    w = (s = R, p = k(), function () {
      var t,
        n = (0, f.default)(s);
      if (p) {
        var u = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function R(t, u, l) {
    var o;
    return (0, n.default)(this, R), (o = w.call(this, {
      type: 'props',
      props: u
    }, Object.values(t).filter(function (t) {
      return !(t instanceof h.default);
    })))._config = u, o._props = t, o._callback = l, o.__attach(), o;
  }
  return (0, u.default)(R, [{
    key: "toString",
    value: function () {
      return "AnimatedProps, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      var t = {};
      for (var n in this._props) {
        var u = this._props[n];
        u instanceof v.default && (t[n] = u.__getValue());
      }
      return t;
    }
  }, {
    key: "__detach",
    value: function () {
      var t = (0, _.findNodeHandle)(this._animatedView);
      (0, y.default)(null != t, 'Unable to locate attached view in the native tree'), this._disconnectAnimatedView(t), (0, l.default)((0, f.default)(R.prototype), "__detach", this).call(this);
    }
  }, {
    key: "update",
    value: function () {
      this._callback(), this._animatedView && (0, V.val)(this);
    }
  }, {
    key: "setNativeView",
    value: function (t) {
      if (this._animatedView !== t) {
        this._animatedView = t;
        var n = (0, _.findNodeHandle)(this._animatedView);
        (0, y.default)(null != n, 'Unable to locate attached view in the native tree'), this._connectAnimatedView(n);
      }
    }
  }]), R;
}(v.default);

}
