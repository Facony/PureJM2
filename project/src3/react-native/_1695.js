/*!
 * module 1695
 * deps: [1,456,58,155,156,157,159,162,55,1676,1669,1692,1680,1666,1694,1681]
 */
export default function __module_1695__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  f = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  h = t(r(d[8])),
  p = t(r(d[9])),
  v = r(d[10]),
  y = t(r(d[11])),
  x = r(d[12]),
  P = t(r(d[13])),
  N = t(r(d[14])),
  R = r(d[15]);
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var B = function (t) {
  (0, u.default)(_, t);
  var P,
    B,
    O = (P = _, B = k(), function () {
      var t,
        n = (0, s.default)(P);
      if (B) {
        var f = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, f);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function _() {
    var t;
    (0, l.default)(this, _);
    for (var n = arguments.length, o = new Array(n), u = 0; u < n; u++) o[u] = arguments[u];
    return (t = O.call.apply(O, [this].concat(o))).setNativeProps = function (n) {
      var l = !n.matrix && (0, p.default)(n);
      l && (n.matrix = l), (0, f.default)(n, (0, x.pickNotNil)((0, y.default)(n, !0))), t.root && t.root.setNativeProps(n);
    }, t;
  }
  return (0, o.default)(_, [{
    key: "render",
    value: function () {
      var t = this.props,
        l = t.children,
        o = t.xlinkHref,
        u = t.href,
        c = void 0 === u ? o : u,
        s = t.startOffset,
        p = void 0 === s ? 0 : s,
        P = t.method,
        k = t.spacing,
        B = t.side,
        O = t.alignmentBaseline,
        _ = t.midLine,
        w = (0, n.default)(t, ["children", "xlinkHref", "href", "startOffset", "method", "spacing", "side", "alignmentBaseline", "midLine"]),
        L = c && c.match(x.idPattern),
        M = L && L[1];
      if (M) {
        var T = (0, v.withoutXY)(this, w);
        return (0, f.default)(T, (0, y.default)({
          children: l
        }, !0), {
          href: M,
          startOffset: p,
          method: P,
          spacing: k,
          side: B,
          alignmentBaseline: O,
          midLine: _
        }), T.ref = this.refMethod, h.default.createElement(R.RNSVGTextPath, T);
      }
      return console.warn('Invalid `href` prop for `TextPath` element, expected a href like "#id", but got: "' + c + '"'), h.default.createElement(N.default, {
        ref: this.refMethod
      }, l);
    }
  }]), _;
}(P.default);
e.default = B, B.displayName = 'TextPath';
}
