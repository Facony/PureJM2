/*!
 * module 1663
 * deps: [1,155,157,159,162,55,2,1664]
 */
export default function __module_1663__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  f = t(r(d[4])),
  c = y(r(d[5])),
  u = r(d[6]),
  p = y(r(d[7]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    l = new WeakMap();
  return (h = function (t) {
    return t ? l : o;
  })(t);
}
function y(t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var l = h(o);
  if (l && l.has(t)) return l.get(t);
  var n = {},
    f = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var u = f ? Object.getOwnPropertyDescriptor(t, c) : null;
    u && (u.get || u.set) ? Object.defineProperty(n, c, u) : n[c] = t[c];
  }
  return n.default = t, l && l.set(t, n), n;
}
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function v(t) {
  var o = t.toLowerCase(),
    l = [];
  if (o && /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/.test(o)) {
    if (4 === o.length) {
      for (var n = "#", f = 1; f < 4; f += 1) n += o.slice(f, f + 1).concat(o.slice(f, f + 1));
      o = n;
    }
    for (var c = 1; c < 7; c += 2) l.push(parseInt("0x" + o.slice(c, c + 2)));
    return l;
  }
  throw Error("Invalid Color!");
}
var x = function (t) {
  (0, l.default)(E, t);
  var h,
    y,
    x = (h = E, y = s(), function () {
      var t,
        o = (0, f.default)(h);
      if (y) {
        var l = (0, f.default)(this).constructor;
        t = Reflect.construct(o, arguments, l);
      } else t = o.apply(this, arguments);
      return (0, n.default)(this, t);
    });
  function E() {
    var t;
    (0, o.default)(this, E);
    for (var l = arguments.length, n = new Array(l), f = 0; f < l; f++) n[f] = arguments[f];
    return (t = x.call.apply(x, [this].concat(n))).render = function () {
      var o = t.props,
        l = o.setting,
        n = l.width,
        f = void 0 === n ? 0 : n,
        h = l.height,
        y = void 0 === h ? 0 : h,
        s = l.color,
        x = void 0 === s ? "#000" : s,
        E = l.border,
        b = void 0 === E ? 0 : E,
        R = l.radius,
        w = void 0 === R ? 0 : R,
        O = l.opacity,
        B = void 0 === O ? 1 : O,
        P = l.x,
        q = void 0 === P ? 0 : P,
        L = l.y,
        M = void 0 === L ? 0 : L,
        k = l.style,
        C = void 0 === k ? {} : k,
        G = o.children,
        j = b,
        S = f - 2 * w,
        _ = y - 2 * w,
        z = v(x),
        A = function (t) {
          return [c.default.createElement(p.Stop, {
            offset: "0",
            stopColor: x,
            stopOpacity: B,
            key: t + 'Linear0'
          }), c.default.createElement(p.Stop, {
            offset: "1",
            stopColor: x,
            stopOpacity: "0",
            key: t + 'Linear1'
          })];
        },
        D = function (t) {
          return [c.default.createElement(p.Stop, {
            offset: "0",
            stopColor: x,
            stopOpacity: B,
            key: t + 'Radial0'
          }), c.default.createElement(p.Stop, {
            offset: (w / (j + w)).toString(),
            stopColor: x,
            stopOpacity: B,
            key: t + 'Radial1'
          }), c.default.createElement(p.Stop, {
            offset: "1",
            stopColor: x,
            stopOpacity: "0",
            key: t + 'Radial2'
          })];
        },
        T = j + w;
      return c.default.createElement(u.View, {
        style: [{
          position: "relative",
          width: f,
          height: y
        }, C]
      }, c.default.createElement(p.default, {
        height: y + 2 * j + 2 * w,
        width: f + 2 * j + 2 * w,
        style: {
          position: "absolute",
          top: M - j,
          left: q - j
        }
      }, c.default.createElement(p.Defs, null, c.default.createElement(p.LinearGradient, {
        id: "top",
        x1: "0%",
        x2: "0%",
        y1: "100%",
        y2: "0%"
      }, A('BoxTop')), c.default.createElement(p.LinearGradient, {
        id: "bottom",
        x1: "0%",
        x2: "0%",
        y1: "0%",
        y2: "100%"
      }, A('BoxBottom')), c.default.createElement(p.LinearGradient, {
        id: "left",
        x1: "100%",
        y1: "0%",
        x2: "0%",
        y2: "0%"
      }, A('BoxLeft')), c.default.createElement(p.LinearGradient, {
        id: "right",
        x1: "0%",
        y1: "0%",
        x2: "100%",
        y2: "0%"
      }, A('BoxRight')), c.default.createElement(p.RadialGradient, {
        id: "border-left-top",
        r: "100%",
        cx: "100%",
        cy: "100%",
        fx: "100%",
        fy: "100%"
      }, D('BoxLeftTop')), c.default.createElement(p.RadialGradient, {
        id: "border-left-bottom",
        r: "100%",
        cx: "100%",
        cy: "0%",
        fx: "100%",
        fy: "0%"
      }, D('BoxLeftBottom')), c.default.createElement(p.RadialGradient, {
        id: "border-right-top",
        r: "100%",
        cx: "0%",
        cy: "100%",
        fx: "0%",
        fy: "100%"
      }, D('BoxRightTop')), c.default.createElement(p.RadialGradient, {
        id: "border-right-bottom",
        r: "100%",
        cx: "0%",
        cy: "0%",
        fx: "0%",
        fy: "0%"
      }, D('BoxRightBottom'))), c.default.createElement(p.Path, {
        d: "M 0 " + T + ",Q 0 0 " + T + " 0,v " + j + ",q " + -w + " 0 " + -w + " " + w + ",h " + -j + ",z",
        fill: "url(#border-left-top)"
      }), c.default.createElement(p.Path, {
        d: "M " + (S + j + w) + " 0,q " + T + " 0 " + T + " " + T + ",h " + -j + ",q 0 " + -w + " " + -w + " " + -w + ",v " + -j + ",z",
        fill: "url(#border-right-top)"
      }), c.default.createElement(p.Path, {
        d: "M " + (S + j + 2 * w) + " " + (_ + j + w) + ",h " + j + ",q 0 " + T + " -" + T + " " + T + ",v " + -j + ",q " + w + " 0 " + w + " " + -w + ",z",
        fill: "url(#border-right-bottom)"
      }), c.default.createElement(p.Path, {
        d: "M 0 " + (_ + j + w) + ",q 0 " + T + " " + T + " " + T + ",v " + -j + ",q " + -w + " 0 " + -w + " " + -w + ",h " + -j + ",z",
        fill: "url(#border-left-bottom)"
      }), c.default.createElement(p.Rect, {
        x: T,
        y: "0",
        width: S,
        height: j,
        fill: "url(#top)"
      }), c.default.createElement(p.Rect, {
        x: "0",
        y: T,
        width: j,
        height: _,
        fill: "url(#left)"
      }), c.default.createElement(p.Rect, {
        x: S + j + 2 * w,
        y: T,
        width: j,
        height: _,
        fill: "url(#right)"
      }), c.default.createElement(p.Rect, {
        x: T,
        y: _ + j + 2 * w,
        width: S,
        height: j,
        fill: "url(#bottom)"
      }), c.default.createElement(p.Path, {
        d: "M " + T + " " + j + ",h " + S + ",q " + w + " 0 " + w + " " + w + ",v " + _ + ",q 0 " + w + " -" + w + " " + w + ",h -" + S + ",q -" + w + " 0 -" + w + " -" + w + ",v -" + _ + ",q 0 -" + w + " " + w + " -" + w,
        fill: "rgba(" + z[0] + "," + z[1] + "," + z[2] + "," + (B || 1) + ")"
      })), G);
    }, t;
  }
  return E;
}(c.Component);
e.default = x;
}
