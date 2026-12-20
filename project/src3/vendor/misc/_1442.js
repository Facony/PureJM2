/*!
 * module 1442
 * deps: [1,155,156,157,159,162,55,69,1437,1434]
 */
export default function __module_1442__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = y(r(d[6])),
  s = t(r(d[7])),
  p = y(r(d[8]));
t(r(d[9]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (h = function (t) {
    return t ? u : n;
  })(t);
}
function y(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = h(n);
  if (u && u.has(t)) return u.get(t);
  var o = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
    c && (c.get || c.set) ? Object.defineProperty(o, f, c) : o[f] = t[f];
  }
  return o.default = t, u && u.set(t, o), o;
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
var O = function (t) {
  (0, o.default)(O, t);
  var s,
    h,
    y = (s = O, h = v(), function () {
      var t,
        n = (0, f.default)(s);
      if (h) {
        var u = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function O(t, u) {
    var o;
    return (0, n.default)(this, O), (o = y.call(this, t, u)).state = {
      theme: o.createTheme(t)
    }, o;
  }
  return (0, u.default)(O, [{
    key: "getChildContext",
    value: function () {
      return {
        theme: this.state.theme
      };
    }
  }, {
    key: "UNSAFE_componentWillReceiveProps",
    value: function (t) {
      t.style !== this.props.style && this.setState({
        theme: this.createTheme(t)
      });
    }
  }, {
    key: "createTheme",
    value: function (t) {
      return new p.default(t.style);
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props.children;
      return c.Children.only(t);
    }
  }]), O;
}(c.default.Component);
e.default = O, O.propTypes = {
  children: s.default.element.isRequired,
  style: s.default.object
}, O.defaultProps = {
  style: {}
}, O.childContextTypes = {
  theme: p.ThemeShape.isRequired
};
}
