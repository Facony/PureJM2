/*!
 * module 1447
 * deps: [1,58,155,156,157,159,162,55,2,1446,1448,1445]
 */
export default function __module_1447__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, c, l) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[7])),
  p = r(d[8]),
  h = t(r(d[9])),
  y = (t(r(d[10])), t(r(d[11])));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function P() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var O = function (t) {
  (0, f.default)(R, t);
  var v,
    O,
    w = (v = R, O = P(), function () {
      var t,
        n = (0, l.default)(v);
      if (O) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function R() {
    return (0, o.default)(this, R), w.apply(this, arguments);
  }
  return (0, u.default)(R, [{
    key: "prepareRootProps",
    value: function () {
      var t = {
        style: {
          flex: 1,
          flexDirection: this.ifRow() ? 'column' : 'row'
        }
      };
      return (0, h.default)(this.props, t);
    }
  }, {
    key: "ifRow",
    value: function () {
      var t = !1;
      return s.default.Children.forEach(this.props.children, function (n) {
        n && n.type == y.default && (t = !0);
      }), t;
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
      return this.props.onPress ? s.default.createElement(p.TouchableOpacity, {
        onPress: this.props.onPress
      }, s.default.createElement(p.View, (0, n.default)({
        ref: function (n) {
          return t._root = n;
        }
      }, this.props, this.prepareRootProps()), this.props.children)) : s.default.createElement(p.View, (0, n.default)({
        ref: function (n) {
          return t._root = n;
        }
      }, this.props, this.prepareRootProps()), this.props.children);
    }
  }]), R;
}(s.Component);
e.default = O;
}
