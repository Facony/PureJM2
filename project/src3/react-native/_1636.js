/*!
 * module 1636
 * deps: [1,58,456,155,156,157,159,162,55,2,1637]
 */
export default function __module_1636__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = b(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var f = u ? Object.getOwnPropertyDescriptor(t, s) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, s, f) : l[s] = t[s];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[8])),
  y = r(d[9]),
  h = t(r(d[10]));
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (b = function (t) {
    return t ? o : n;
  })(t);
}
function R() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = function (t, n) {
    return Array.isArray(n) && console.warn("LinearGradient '" + t + "' property should be an object with fields 'x' and 'y', Array type is deprecated."), null !== n && 'object' == typeof n ? [n.x, n.y] : n;
  },
  P = function (t) {
    (0, s.default)(j, t);
    var b,
      P,
      O = (b = j, P = R(), function () {
        var t,
          n = (0, c.default)(b);
        if (P) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function j() {
      return (0, l.default)(this, j), O.apply(this, arguments);
    }
    return (0, u.default)(j, [{
      key: "setNativeProps",
      value: function (t) {
        this.gradientRef.setNativeProps(t);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          l = this.props,
          u = l.children,
          s = l.colors,
          f = l.end,
          c = l.locations,
          b = l.useAngle,
          R = l.angleCenter,
          P = l.angle,
          O = l.start,
          j = l.style,
          w = (0, o.default)(l, ["children", "colors", "end", "locations", "useAngle", "angleCenter", "angle", "start", "style"]);
        s && c && s.length !== c.length && console.warn('LinearGradient colors and locations props should be arrays of the same length');
        var A,
          B = y.StyleSheet.flatten(j) || {},
          C = B.borderRadius || 0,
          L = (A = C, function (t) {
            return 'number' == typeof t ? t : A;
          }),
          _ = [L(B.borderTopLeftRadius), L(B.borderTopLeftRadius), L(B.borderTopRightRadius), L(B.borderTopRightRadius), L(B.borderBottomRightRadius), L(B.borderBottomRightRadius), L(B.borderBottomLeftRadius), L(B.borderBottomLeftRadius)];
        return p.default.createElement(y.View, (0, n.default)({
          ref: function (n) {
            t.gradientRef = n;
          }
        }, w, {
          style: j
        }), p.default.createElement(h.default, {
          style: {
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0
          },
          colors: (function (_cc) { try { var _pp = _cc.map(y.processColor); var _dbg = _cc.map(function (_x) { var _s = String(_x); var _codes = []; for (var _i = 0; _i < Math.min(_s.length, 24); _i++) _codes.push(_s.charCodeAt(_i)); return _codes.join(','); }); console.log('[GRAD2] codes=' + JSON.stringify(_dbg) + ' out=' + JSON.stringify(_pp)); return _pp; } catch (_e) { console.log('[GRAD] err ' + _e); return []; } })(s),
          startPoint: v('start', O),
          endPoint: v('end', f),
          locations: c ? c.slice(0, s.length) : null,
          useAngle: b,
          angleCenter: v('angleCenter', R),
          angle: P,
          borderRadii: _
        }), u);
      }
    }]), j;
  }(p.Component);
e.default = P, P.defaultProps = {
  start: {
    x: .5,
    y: 0
  },
  end: {
    x: .5,
    y: 1
  }
};
}
