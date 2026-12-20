/*!
 * module 274
 * deps: [8,12,53,25,26,36,38,35,275,276,49,55,45]
 */
export default function __module_274__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  f = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  l = t(r(d[6])),
  c = t(r(d[7])),
  p = v(r(d[8]));
v(r(d[9]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (h = function (t) {
    return t ? o : n;
  })(t);
}
function v(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = h(n);
  if (o && o.has(t)) return o.get(t);
  var f = {},
    s = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
    var l = s ? Object.getOwnPropertyDescriptor(t, u) : null;
    l && (l.get || l.set) ? Object.defineProperty(f, u, l) : f[u] = t[u];
  }
  return f.default = t, o && o.set(t, f), f;
}
function R() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[10]);
var y,
  _ = r(d[11]),
  N = r(d[12]).getViewManagerConfig('AndroidSwipeRefreshLayout');
y = N ? N.Constants : {
  SIZE: {}
};
var O = function (t) {
  (0, u.default)(N, t);
  var h,
    v,
    y = (h = N, v = R(), function () {
      var t,
        n = (0, c.default)(h);
      if (v) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function N() {
    var t;
    (0, f.default)(this, N);
    for (var n = arguments.length, o = new Array(n), s = 0; s < n; s++) o[s] = arguments[s];
    return (t = y.call.apply(y, [this].concat(o)))._lastNativeRefreshing = !1, t._onRefresh = function () {
      t._lastNativeRefreshing = !0, t.props.onRefresh && t.props.onRefresh(), t.forceUpdate();
    }, t._setNativeRef = function (n) {
      t._nativeRef = n;
    }, t;
  }
  return (0, s.default)(N, [{
    key: "componentDidMount",
    value: function () {
      this._lastNativeRefreshing = this.props.refreshing;
    }
  }, {
    key: "componentDidUpdate",
    value: function (t) {
      this.props.refreshing !== t.refreshing ? this._lastNativeRefreshing = this.props.refreshing : this.props.refreshing !== this._lastNativeRefreshing && this._nativeRef && (p.Commands.setNativeRefreshing(this._nativeRef, this.props.refreshing), this._lastNativeRefreshing = this.props.refreshing);
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        f = (t.tintColor, t.titleColor, t.title, (0, o.default)(t, ["tintColor", "titleColor", "title"]));
      return _.createElement(p.default, (0, n.default)({}, f, {
        ref: this._setNativeRef,
        onRefresh: this._onRefresh
      }));
    }
  }]), N;
}(_.Component);
O.SIZE = y.SIZE, m.exports = O;

}
