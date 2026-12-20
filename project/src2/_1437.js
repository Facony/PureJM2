/*!
 * module 1437
 * deps: [1,155,156,69,1438,1439,1434]
 */
export default function __module_1437__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ThemeShape = e.default = void 0;
var u,
  n = t(r(d[1])),
  h = t(r(d[2])),
  f = r(d[3]),
  l = t(r(d[4])),
  o = t(r(d[5])),
  s = t(r(d[6])),
  c = "@@shoutem.theme/themeStyle",
  y = "@@shoutem.theme/themeCachedStyle",
  p = function (t, u) {
    return (0, s.default)((0, l.default)(t, u));
  },
  v = function () {
    function t(u) {
      (0, n.default)(this, t), this[c] = p(u), this[y] = {};
    }
    return (0, h.default)(t, [{
      key: "createComponentStyle",
      value: function (t, u) {
        if (this[y][t]) return this[y][t];
        var n = p(u, this[c]);
        return this[y][t] = (0, o.default)(n, this[c][t], this[c]), this[y][t];
      }
    }], [{
      key: "setDefaultThemeStyle",
      value: function (n) {
        u = new t(n);
      }
    }, {
      key: "getDefaultTheme",
      value: function () {
        return u || (u = new t({})), u;
      }
    }]), t;
  }();
e.default = v;
var S = f.PropTypes.shape({
  createComponentStyle: f.PropTypes.func.isRequired
});
e.ThemeShape = S;
}
