/*!
 * module 601
 * deps: [1,58,456,155,156,157,159,162,55,598,2]
 */
export default function __module_601__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  p = S(r(d[8])),
  y = S(r(d[9])),
  h = r(d[10]);
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (v = function (t) {
    return t ? l : n;
  })(t);
}
function S(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var l = v(n);
  if (l && l.has(t)) return l.get(t);
  var o = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
    var f = u ? Object.getOwnPropertyDescriptor(t, s) : null;
    f && (f.get || f.set) ? Object.defineProperty(o, s, f) : o[s] = t[s];
  }
  return o.default = t, l && l.set(t, o), o;
}
function O() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var C = function (t) {
  (0, s.default)(U, t);
  var v,
    S,
    C = (v = U, S = O(), function () {
      var t,
        n = (0, c.default)(v);
      if (S) {
        var l = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, l);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function U(t) {
    var n;
    return (0, o.default)(this, U), (n = C.call(this, t)).showUnderlay = function () {
      n.hasPressHandler() && (n.setState({
        extraChildStyle: {
          opacity: n.props.activeOpacity
        },
        extraUnderlayStyle: {
          backgroundColor: n.props.underlayColor
        }
      }), null == n.props.onShowUnderlay || n.props.onShowUnderlay());
    }, n.hasPressHandler = function () {
      return n.props.onPress || n.props.onPressIn || n.props.onPressOut || n.props.onLongPress;
    }, n.hideUnderlay = function () {
      n.setState({
        extraChildStyle: null,
        extraUnderlayStyle: null
      }), null == n.props.onHideUnderlay || n.props.onHideUnderlay();
    }, n.onStateChange = function (t, l) {
      l === y.TOUCHABLE_STATE.BEGAN ? n.showUnderlay() : l !== y.TOUCHABLE_STATE.UNDETERMINED && l !== y.TOUCHABLE_STATE.MOVED_OUTSIDE || n.hideUnderlay();
    }, n.state = {
      extraChildStyle: null,
      extraUnderlayStyle: null
    }, n;
  }
  return (0, u.default)(U, [{
    key: "renderChildren",
    value: function () {
      if (!this.props.children) return p.createElement(h.View, null);
      var t = p.Children.only(this.props.children);
      return p.cloneElement(t, {
        style: h.StyleSheet.compose(t.props.style, this.state.extraChildStyle)
      });
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        o = t.style,
        u = void 0 === o ? {} : o,
        s = (0, l.default)(t, ["style"]),
        f = this.state.extraUnderlayStyle;
      return p.createElement(y.default, (0, n.default)({}, s, {
        style: [u, f],
        onStateChange: this.onStateChange
      }), this.renderChildren());
    }
  }]), U;
}(p.Component);
e.default = C, C.defaultProps = (0, n.default)({}, y.default.defaultProps, {
  activeOpacity: .85,
  delayPressOut: 100,
  underlayColor: 'black'
});
}
