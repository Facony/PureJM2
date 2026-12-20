/*!
 * module 1959
 * deps: [1,58,155,156,157,159,162,55,69,1922,1960,1961,1962]
 */
export default function __module_1959__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.SearchBar = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  c = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  o = t(r(d[6])),
  s = t(r(d[7])),
  h = t(r(d[8])),
  p = r(d[9]),
  v = t(r(d[10])),
  y = t(r(d[11])),
  b = t(r(d[12]));
function B() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = {
    ios: v.default,
    android: y.default,
    default: b.default
  },
  _ = function (t) {
    (0, f.default)(y, t);
    var h,
      p,
      v = (h = y, p = B(), function () {
        var t,
          n = (0, o.default)(h);
        if (p) {
          var u = (0, o.default)(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function y() {
      var t;
      (0, u.default)(this, y);
      for (var n = arguments.length, c = new Array(n), f = 0; f < n; f++) c[f] = arguments[f];
      return (t = v.call.apply(v, [this].concat(c))).focus = function () {
        t.searchbar.focus();
      }, t.blur = function () {
        t.searchbar.blur();
      }, t.clear = function () {
        t.searchbar.clear();
      }, t.cancel = function () {
        t.searchbar.cancel && t.searchbar.cancel();
      }, t;
    }
    return (0, c.default)(y, [{
      key: "render",
      value: function () {
        var t = this,
          u = R[this.props.platform] || b.default;
        return s.default.createElement(u, (0, n.default)({
          ref: function (n) {
            t.searchbar = n;
          }
        }, this.props));
      }
    }]), y;
  }(s.default.Component);
e.SearchBar = _, _.propTypes = {
  platform: h.default.oneOf(['default', 'ios', 'android'])
}, _.defaultProps = {
  platform: 'default'
};
var O = (0, p.withTheme)(_, 'SearchBar');
e.default = O;
}
