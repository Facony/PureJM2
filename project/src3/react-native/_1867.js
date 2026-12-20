/*!
 * module 1867
 * deps: [1,448,155,157,159,162,55,2,1664]
 */
export default function __module_1867__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5])),
  c = h(r(d[6])),
  s = r(d[7]),
  p = h(r(d[8]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (y = function (t) {
    return t ? n : o;
  })(t);
}
function h(t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var n = y(o);
  if (n && n.has(t)) return n.get(t);
  var l = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
    var c = u ? Object.getOwnPropertyDescriptor(t, f) : null;
    c && (c.get || c.set) ? Object.defineProperty(l, f, c) : l[f] = t[f];
  }
  return l.default = t, n && n.set(t, l), l;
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
var b = function (t) {
  (0, l.default)(w, t);
  var y,
    h,
    b = (y = w, h = v(), function () {
      var t,
        o = (0, f.default)(y);
      if (h) {
        var n = (0, f.default)(this).constructor;
        t = Reflect.construct(o, arguments, n);
      } else t = o.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function w() {
    var t;
    (0, n.default)(this, w);
    for (var l = arguments.length, u = new Array(l), f = 0; f < l; f++) u[f] = arguments[f];
    return (t = b.call.apply(b, [this].concat(u))).render = function () {
      var n = t.props,
        l = n.setting,
        u = l.side,
        f = void 0 === u ? "bottom" : u,
        y = l.width,
        h = void 0 === y ? 0 : y,
        v = l.color,
        b = void 0 === v ? "#000" : v,
        w = l.border,
        E = void 0 === w ? 0 : w,
        O = l.opacity,
        x = void 0 === O ? 1 : O,
        j = l.inset,
        B = void 0 !== j && j,
        P = l.style,
        R = void 0 === P ? {} : P,
        L = n.children,
        _ = function (t) {
          return [c.default.createElement(p.Stop, {
            offset: "0",
            stopColor: b,
            stopOpacity: x,
            key: t + 'Linear0'
          }), c.default.createElement(p.Stop, {
            offset: "1",
            stopColor: b,
            stopOpacity: "0",
            key: t + 'Linear1'
          })];
        },
        k = E;
      return c.default.createElement(s.View, {
        style: [{
          position: "relative",
          width: h
        }, R]
      }, function () {
        switch (f) {
          case "top":
            return [c.default.createElement(p.default, {
              height: k,
              width: h + k,
              style: {
                position: "absolute",
                top: B ? 0 : -k
              }
            }, c.default.createElement(p.Defs, null, c.default.createElement(p.LinearGradient, {
              id: "top",
              x1: "0%",
              x2: "0%",
              y1: "100%",
              y2: "0%"
            }, _('BorderTop')), c.default.createElement(p.LinearGradient, {
              id: "top-inset",
              x1: "0%",
              x2: "0%",
              y1: "0%",
              y2: "100%"
            }, _('BorderTopInset'))), c.default.createElement(p.Rect, {
              x: 0,
              y: 0,
              width: h,
              height: k,
              fill: "url(#top" + (B ? "-inset" : "") + ")"
            }))].concat((0, o.default)(L));
          case "bottom":
            return [].concat((0, o.default)(L), [c.default.createElement(p.default, {
              height: k,
              width: h + k,
              style: {
                position: "absolute",
                bottom: B ? -k : 0
              }
            }, c.default.createElement(p.Defs, null, c.default.createElement(p.LinearGradient, {
              id: "bottom",
              x1: "0%",
              x2: "0%",
              y1: "0%",
              y2: "100%"
            }, _('BorderBottom')), c.default.createElement(p.LinearGradient, {
              id: "bottom-inset",
              x1: "0%",
              x2: "0%",
              y1: "100%",
              y2: "0%"
            }, _('BorderBottomInset'))), c.default.createElement(p.Rect, {
              x: 0,
              y: 0,
              width: h,
              height: k,
              fill: "url(#bottom" + (B ? "-inset" : "") + ")"
            }))]);
          default:
            throw new Error("Wrong Type of Side! We just support 'top' and 'bottom'");
        }
      }());
    }, t;
  }
  return w;
}(c.Component);
e.default = b;
}
