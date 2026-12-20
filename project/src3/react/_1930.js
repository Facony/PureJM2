/*!
 * module 1930
 * deps: [1,58,456,155,156,157,159,162,55,1928,419,1927,1931]
 */
export default function __module_1930__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  h = t(r(d[8])),
  s = t(r(d[9])),
  v = t(r(d[10])),
  y = r(d[11]),
  R = t(r(d[12]));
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
var E = function (t) {
    return Boolean(t.prototype && t.prototype.isReactComponent);
  },
  w = function (t, w) {
    var C = function (v) {
        (0, o.default)(N, v);
        var C,
          _,
          B = (C = N, _ = T(), function () {
            var t,
              n = (0, p.default)(C);
            if (_) {
              var u = (0, p.default)(this).constructor;
              t = Reflect.construct(n, arguments, u);
            } else t = n.apply(this, arguments);
            return (0, c.default)(this, t);
          });
        function N() {
          return (0, f.default)(this, N), B.apply(this, arguments);
        }
        return (0, l.default)(N, [{
          key: "render",
          value: function () {
            var f = this.props,
              l = f.forwardedRef,
              o = f.children,
              c = (0, u.default)(f, ["forwardedRef", "children"]);
            return h.default.createElement(y.ThemeConsumer, null, function (u) {
              if (!u) {
                var f = (0, n.default)({}, c, {
                  theme: R.default,
                  children: o
                });
                return E(t) ? h.default.createElement(t, (0, n.default)({
                  ref: l
                }, f)) : h.default.createElement(t, f);
              }
              var p = u.theme,
                v = u.updateTheme,
                y = u.replaceTheme,
                T = (0, n.default)({
                  theme: p,
                  updateTheme: v,
                  replaceTheme: y
                }, (0, s.default)(w && p[w] || {}, c, {
                  clone: !1
                }), {
                  children: o
                });
              return E(t) ? h.default.createElement(t, (0, n.default)({
                ref: l
              }, T)) : h.default.createElement(t, T);
            });
          }
        }]), N;
      }(h.default.Component),
      _ = w ? "Themed." + w : "Themed." + (t.displayName || t.name || 'Component');
    if (E(t)) {
      var B = function (t, u) {
        return h.default.createElement(C, (0, n.default)({}, t, {
          forwardedRef: u
        }));
      };
      return B.displayName = _, (0, v.default)(h.default.forwardRef(B), t);
    }
    return C.displayName = _, C;
  };
e.default = w;
}
