/*!
 * module 1689
 * deps: [1,448,58,456,155,156,161,157,159,162,55,2,1679,1690,1672,1666,1691,1681]
 */
export default function __module_1689__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  h = t(r(d[8])),
  v = t(r(d[9])),
  p = t(r(d[10])),
  y = r(d[11]),
  k = t(r(d[12])),
  b = t(r(d[13])),
  N = t(r(d[14])),
  R = t(r(d[15])),
  L = t(r(d[16])),
  w = r(d[17]);
function M() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var O = y.NativeModules.RNSVGSvgViewManager,
  A = y.StyleSheet.create({
    svg: {
      backgroundColor: 'transparent',
      borderWidth: 0
    }
  }).svg,
  S = function (t) {
    (0, c.default)(x, t);
    var R,
      S,
      W = (R = x, S = M(), function () {
        var t,
          o = (0, v.default)(R);
        if (S) {
          var l = (0, v.default)(this).constructor;
          t = Reflect.construct(o, arguments, l);
        } else t = o.apply(this, arguments);
        return (0, h.default)(this, t);
      });
    function x() {
      var t;
      (0, s.default)(this, x);
      for (var o = arguments.length, l = new Array(o), n = 0; n < o; n++) l[n] = arguments[n];
      return (t = W.call.apply(W, [this].concat(l))).measureInWindow = function (o) {
        var l = (0, f.default)(t).root;
        l && l.measureInWindow(o);
      }, t.measure = function (o) {
        var l = (0, f.default)(t).root;
        l && l.measure(o);
      }, t.measureLayout = function (o, l, n) {
        var s = (0, f.default)(t).root;
        s && s.measureLayout(o, l, n);
      }, t.setNativeProps = function (o) {
        var l = o.width,
          n = o.height;
        l && (o.bbWidth = l), n && (o.bbHeight = n);
        var s = (0, f.default)(t).root;
        s && s.setNativeProps(o);
      }, t.toDataURL = function (o, l) {
        if (o) {
          var n = (0, y.findNodeHandle)(t.root);
          O.toDataURL(n, l, o);
        }
      }, t;
    }
    return (0, u.default)(x, [{
      key: "render",
      value: function () {
        var t = this.props,
          s = t.style,
          u = t.opacity,
          f = t.viewBox,
          c = t.children,
          h = t.onLayout,
          v = t.preserveAspectRatio,
          y = (0, n.default)(t, ["style", "opacity", "viewBox", "children", "onLayout", "preserveAspectRatio"]),
          R = (0, l.default)({}, Array.isArray(s) ? Object.assign.apply(Object, [{}].concat((0, o.default)(s))) : s, y),
          M = R.color,
          O = R.width,
          S = R.height,
          W = R.focusable,
          x = R.font,
          B = R.transform,
          D = R.fill,
          j = R.fillOpacity,
          P = R.fillRule,
          I = R.stroke,
          _ = R.strokeWidth,
          H = R.strokeOpacity,
          V = R.strokeDasharray,
          C = R.strokeDashoffset,
          E = R.strokeLinecap,
          G = R.strokeLinejoin,
          U = R.strokeMiterlimit;
        void 0 === O && void 0 === S && (O = S = '100%');
        var Y = y;
        Y.focusable = Boolean(W) && 'false' !== W;
        var q = [A];
        s && q.push(s);
        var z = !1,
          F = {},
          J = null != u ? +u : NaN;
        if (isNaN(J) || (z = !0, F.opacity = J), O && S) {
          z = !0;
          var K = parseInt(O, 10),
            Q = parseInt(S, 10),
            T = isNaN(K) || '%' === O[O.length - 1],
            X = isNaN(Q) || '%' === S[S.length - 1];
          F.width = T ? O : K, F.height = X ? S : Q, F.flex = 0;
        }
        z && q.push(F), Y.style = q.length > 1 ? q : A, null != O && (Y.bbWidth = O), null != S && (Y.bbHeight = S), (0, k.default)(Y, Y, this);
        var Z = (0, N.default)(M);
        return null != Z && (Y.color = Z, Y.tintColor = Z), null != h && (Y.onLayout = h), p.default.createElement(w.RNSVGSvg, (0, l.default)({}, Y, {
          ref: this.refMethod
        }, (0, b.default)({
          viewBox: f,
          preserveAspectRatio: v
        })), p.default.createElement(L.default, {
          children: c,
          style: s,
          font: x,
          transform: B,
          fill: D,
          fillOpacity: j,
          fillRule: P,
          stroke: I,
          strokeWidth: _,
          strokeOpacity: H,
          strokeDasharray: V,
          strokeDashoffset: C,
          strokeLinecap: E,
          strokeLinejoin: G,
          strokeMiterlimit: U
        }));
      }
    }]), x;
  }(R.default);
e.default = S, S.displayName = 'Svg', S.defaultProps = {
  preserveAspectRatio: 'xMidYMid meet'
};
}
