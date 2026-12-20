/*!
 * module 2063
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_2063__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5])),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, f, c) : l[f] = t[f];
    }
    l.default = t, o && o.set(t, l);
    return l;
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
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = s.StyleSheet.create({
    fullOverlay: {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'transparent',
      position: 'absolute'
    },
    emptyOverlay: {
      width: 0,
      height: 0,
      backgroundColor: 'transparent',
      position: 'absolute'
    }
  }),
  h = function (t) {
    (0, l.default)(O, t);
    var p,
      h,
      b = (p = O, h = y(), function () {
        var t,
          n = (0, f.default)(p);
        if (h) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function O() {
      var t;
      (0, n.default)(this, O);
      for (var o = arguments.length, l = new Array(o), u = 0; u < o; u++) l[u] = arguments[u];
      return (t = b.call.apply(b, [this].concat(l))).state = {
        fadeAnim: new s.Animated.Value(0),
        overlayStyle: v.emptyOverlay
      }, t;
    }
    return (0, o.default)(O, [{
      key: "onAnimatedEnd",
      value: function () {
        this.props.visible || this.setState({
          overlayStyle: v.emptyOverlay
        });
      }
    }, {
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        return t.visible && this.setState({
          overlayStyle: v.fullOverlay
        }), s.Animated.timing(this.state.fadeAnim, {
          toValue: t.visible ? 1 : 0,
          duration: 300,
          useNativeDriver: !1
        }).start(this.onAnimatedEnd.bind(this));
      }
    }, {
      key: "render",
      value: function () {
        return c.createElement(s.Animated.View, {
          style: [this.state.overlayStyle, {
            opacity: this.state.fadeAnim
          }]
        }, this.props.children);
      }
    }]), O;
  }(c.Component);
e.default = h;
}
