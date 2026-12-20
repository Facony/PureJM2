/*!
 * module 2064
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_2064__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, c, l) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[6])),
  s = r(d[7]);
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (p = function (t) {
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
var y = -300,
  h = function (t) {
    (0, u.default)(O, t);
    var p,
      h,
      b = (p = O, h = v(), function () {
        var t,
          n = (0, c.default)(p);
        if (h) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function O() {
      var t;
      (0, n.default)(this, O);
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      return (t = b.call.apply(b, [this].concat(u))).state = {
        bottom: new s.Animated.Value(y)
      }, t;
    }
    return (0, o.default)(O, [{
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        return s.Animated.timing(this.state.bottom, {
          toValue: t.visible ? 0 : y,
          duration: 300,
          useNativeDriver: !1
        }).start();
      }
    }, {
      key: "render",
      value: function () {
        return l.createElement(s.Animated.View, {
          style: {
            bottom: this.state.bottom
          }
        }, this.props.children);
      }
    }]), O;
  }(l.Component);
e.default = h;
}
