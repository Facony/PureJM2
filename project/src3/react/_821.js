/*!
 * module 821
 * deps: [1,440,58,155,156,157,159,162,822,820,55,69,812]
 */
export default function __module_821__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, p) {
  var h, I;
  return I = h = function (t) {
    (0, l.default)(k, t);
    var h,
      y,
      I = (h = k, y = b(), function () {
        var t,
          n = (0, f.default)(h);
        if (y) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function k() {
      var t;
      (0, c.default)(this, k);
      for (var n = arguments.length, o = new Array(n), u = 0; u < n; u++) o[u] = arguments[u];
      return (t = I.call.apply(I, [this].concat(o))).state = {
        icon: void 0,
        selectedIcon: void 0
      }, t;
    }
    return (0, u.default)(k, [{
      key: "componentDidMount",
      value: function () {
        this.updateIconSource(), this.updateSelectedIconSource();
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        w(t, this.props) || this.updateIconSource(), x(t, this.props) || this.updateSelectedIconSource();
      }
    }, {
      key: "updateIconSource",
      value: function () {
        var t, o, c, u, l;
        return n.default.async(function (s) {
          for (;;) switch (s.prev = s.next) {
            case 0:
              if (t = this.props, o = t.iconName, c = t.iconSize, u = t.iconColor, !o) {
                s.next = 8;
                break;
              }
              return s.next = 4, n.default.awrap(p(o, c, u));
            case 4:
              l = s.sent, this.setState({
                icon: l
              }), s.next = 9;
              break;
            case 8:
              this.state.icon && this.setState({
                icon: void 0
              });
            case 9:
            case "end":
              return s.stop();
          }
        }, null, this, null, Promise);
      }
    }, {
      key: "updateSelectedIconSource",
      value: function () {
        var t, o, c, u, l, s, f;
        return n.default.async(function (h) {
          for (;;) switch (h.prev = h.next) {
            case 0:
              if (t = this.props, o = t.iconName, c = t.iconColor, u = t.iconSize, l = t.selectedIconName, s = t.selectedIconColor, !l && !s) {
                h.next = 8;
                break;
              }
              return h.next = 4, n.default.awrap(p(l || o, u, s || c));
            case 4:
              f = h.sent, this.setState({
                selectedIcon: f
              }), h.next = 9;
              break;
            case 8:
              this.state.selectedIcon && this.setState({
                selectedIcon: void 0
              });
            case 9:
            case "end":
              return h.stop();
          }
        }, null, this, null, Promise);
      }
    }, {
      key: "render",
      value: function () {
        return v.default.createElement(S.TabBarIOS.Item, (0, o.default)({}, this.state, this.props));
      }
    }]), k;
  }(v.PureComponent), h.propTypes = {
    iconName: t.isRequired,
    selectedIconName: t,
    iconSize: y.default.number,
    iconColor: y.default.any,
    selectedIconColor: y.default.any
  }, h.defaultProps = {
    iconSize: 30
  }, I;
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  c = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  h = t(r(d[9])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = I(n);
    if (o && o.has(t)) return o.get(t);
    var c = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(c, l, s) : c[l] = t[l];
    }
    c.default = t, o && o.set(t, c);
    return c;
  }(r(d[10])),
  y = t(r(d[11])),
  S = r(d[12]);
function I(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (I = function (t) {
    return t ? o : n;
  })(t);
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = ['iconName', 'iconSize', 'iconColor'],
  O = [].concat(k, ['selectedIconName', 'selectedIconColor']),
  P = function (t) {
    return function (n, o) {
      return (0, p.default)((0, h.default)(n, t), (0, h.default)(o, t));
    };
  },
  w = P(k),
  x = P(O);
}
