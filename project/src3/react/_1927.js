/*!
 * module 1927
 * deps: [1,155,156,157,159,162,55,69,1928,1925,1929]
 */
export default function __module_1927__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ThemeConsumer = e.default = e.ThemeContext = void 0;
var u = t(r(d[1])),
  n = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  h = t(r(d[7])),
  s = t(r(d[8])),
  p = t(r(d[9])),
  v = t(r(d[10]));
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = c.default.createContext({
  theme: {
    colors: p.default
  }
});
e.ThemeContext = y;
var C = function (t) {
  (0, f.default)(k, t);
  var h,
    C,
    R = (h = k, C = T(), function () {
      var t,
        u = (0, o.default)(h);
      if (C) {
        var n = (0, o.default)(this).constructor;
        t = Reflect.construct(u, arguments, n);
      } else t = u.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function k(t) {
    var n;
    (0, u.default)(this, k), (n = R.call(this, t)).updateTheme = function (t) {
      n.setState(function (u) {
        var n = u.theme;
        return {
          theme: (0, s.default)(n, t)
        };
      });
    }, n.replaceTheme = function (t) {
      n.setState(function () {
        return {
          theme: (0, s.default)(n.defaultTheme, t)
        };
      });
    }, n.getTheme = function () {
      return n.state.theme;
    };
    var f = t.useDark ? v.default : p.default;
    return n.defaultTheme = (0, s.default)({
      colors: f
    }, t.theme), n.state = {
      theme: n.defaultTheme
    }, n;
  }
  return (0, n.default)(k, [{
    key: "render",
    value: function () {
      return c.default.createElement(y.Provider, {
        value: {
          theme: this.state.theme,
          updateTheme: this.updateTheme,
          replaceTheme: this.replaceTheme
        }
      }, this.props.children);
    }
  }]), k;
}(c.default.Component);
e.default = C, C.propTypes = {
  theme: h.default.object,
  children: h.default.node.isRequired,
  useDark: h.default.bool
}, C.defaultProps = {
  theme: {},
  useDark: !1
};
var R = y.Consumer;
e.ThemeConsumer = R;
}
