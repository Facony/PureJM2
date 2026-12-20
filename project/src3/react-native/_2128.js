/*!
 * module 2128
 * deps: [1,58,155,156,157,159,162,55,2,2129,2132,2133,2134]
 */
export default function __module_2128__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = P(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, l, c) : o[l] = t[l];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[7])),
  s = r(d[8]),
  h = t(r(d[9])),
  v = t(r(d[10])),
  y = t(r(d[11])),
  O = t(r(d[12]));
function P(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (P = function (t) {
    return t ? u : n;
  })(t);
}
function R(t) {
  var n = w();
  return function () {
    var u,
      o = (0, c.default)(t);
    if (n) {
      var f = (0, c.default)(this).constructor;
      u = Reflect.construct(o, arguments, f);
    } else u = o.apply(this, arguments);
    return (0, l.default)(this, u);
  };
}
function w() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var b = function (t) {
    (0, f.default)(l, t);
    var n = R(l);
    function l() {
      return (0, u.default)(this, l), n.apply(this, arguments);
    }
    return (0, o.default)(l, [{
      key: "render",
      value: function () {
        throw null;
      }
    }]), l;
  }(p.Component),
  k = function (t) {
    (0, f.default)(c, t);
    var l = R(c);
    function c() {
      var t;
      (0, u.default)(this, c);
      for (var n = arguments.length, o = new Array(n), f = 0; f < n; f++) o[f] = arguments[f];
      return (t = l.call.apply(l, [this].concat(o))).pickerRef = p.createRef(), t.blur = function () {
        var n;
        null == (n = t.pickerRef.current) || n.blur();
      }, t.focus = function () {
        var n;
        null == (n = t.pickerRef.current) || n.focus();
      }, t;
    }
    return (0, o.default)(c, [{
      key: "render",
      value: function () {
        return 'ios' === s.Platform.OS ? p.createElement(v.default, this.props, this.props.children) : 'macos' === s.Platform.OS ? p.createElement(O.default, this.props, this.props.children) : 'android' === s.Platform.OS ? p.createElement(h.default, (0, n.default)({
          ref: this.pickerRef
        }, this.props), this.props.children) : 'windows' === s.Platform.OS ? p.createElement(y.default, this.props, this.props.children) : null;
      }
    }]), c;
  }(p.Component);
k.MODE_DIALOG = "dialog", k.MODE_DROPDOWN = 'dropdown', k.Item = b, k.defaultProps = {
  mode: "dialog"
};
var _ = k;
e.default = _;
}
