/*!
 * module 1448
 * deps: [1,58,155,156,157,159,162,55,2,1446]
 */
export default function __module_1448__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  s = t(r(d[5])),
  p = t(r(d[6])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = y(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, s) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, s, p) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[7])),
  c = r(d[8]),
  h = t(r(d[9]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (y = function (t) {
    return t ? o : n;
  })(t);
}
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
var P = function (t) {
  (0, f.default)(R, t);
  var y,
    P,
    O = (y = R, P = v(), function () {
      var t,
        n = (0, p.default)(y);
      if (P) {
        var o = (0, p.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, s.default)(this, t);
    });
  function R() {
    return (0, o.default)(this, R), O.apply(this, arguments);
  }
  return (0, u.default)(R, [{
    key: "prepareRootProps",
    value: function () {
      var t = c.StyleSheet.flatten(this.props.style),
        n = {
          style: {
            flexDirection: 'column',
            flex: this.props.size ? this.props.size : t && t.width ? 0 : 1
          }
        };
      return (0, h.default)(this.props, n);
    }
  }, {
    key: "setNativeProps",
    value: function (t) {
      this._root.setNativeProps(t);
    }
  }, {
    key: "render",
    value: function () {
      var t = this;
      return this.props.onPress ? l.default.createElement(c.TouchableOpacity, (0, n.default)({
        onPress: this.props.onPress
      }, this.prepareRootProps()), l.default.createElement(c.View, (0, n.default)({
        ref: function (n) {
          return t._root = n;
        }
      }, this.props, this.prepareRootProps()), this.props.children)) : l.default.createElement(c.View, (0, n.default)({
        ref: function (n) {
          return t._root = n;
        }
      }, this.props, this.prepareRootProps()), this.props.children);
    }
  }]), R;
}(l.Component);
e.default = P;
}
