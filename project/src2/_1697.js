/*!
 * module 1697
 * deps: [1,58,155,156,157,159,162,55,2,1690,1669,1666,1681]
 */
export default function __module_1697__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var u = t(r(d[1])),
  n = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  h = r(d[8]),
  p = r(d[9]),
  v = r(d[10]),
  y = t(r(d[11])),
  R = r(d[12]);
function x() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var M = /\s+/,
  w = function (t) {
    (0, l.default)(S, t);
    var y,
      w,
      O = (y = S, w = x(), function () {
        var t,
          u = (0, c.default)(y);
        if (w) {
          var n = (0, c.default)(this).constructor;
          t = Reflect.construct(u, arguments, n);
        } else t = u.apply(this, arguments);
        return (0, o.default)(this, t);
      });
    function S() {
      return (0, n.default)(this, S), O.apply(this, arguments);
    }
    return (0, f.default)(S, [{
      key: "render",
      value: function () {
        var t = this.props,
          n = t.preserveAspectRatio,
          f = t.x,
          l = t.y,
          o = t.width,
          c = t.height,
          y = t.xlinkHref,
          x = t.href,
          w = void 0 === x ? y : x,
          O = n ? n.trim().split(M) : [],
          S = O[0],
          _ = O[1];
        return s.default.createElement(R.RNSVGImage, (0, u.default)({
          ref: this.refMethod
        }, (0, v.withoutXY)(this, t), {
          x: f,
          y: l,
          width: o,
          height: c,
          meetOrSlice: p.meetOrSliceTypes[_] || 0,
          align: p.alignEnum[S] || 'xMidYMid',
          src: w ? h.Image.resolveAssetSource('string' == typeof w ? {
            uri: w
          } : w) : null
        }));
      }
    }]), S;
  }(y.default);
e.default = w, w.displayName = 'Image', w.defaultProps = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  preserveAspectRatio: 'xMidYMid meet'
};
}
