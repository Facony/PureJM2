/*!
 * module 319
 * deps: [12,53,25,26,36,38,35,297,55,59,83]
 */
export default function __module_319__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  c = r(d[2]),
  o = r(d[3]),
  l = r(d[4]),
  f = r(d[5]),
  u = r(d[6]);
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
var h = r(d[7]),
  v = r(d[8]),
  y = r(d[9]),
  p = r(d[10]),
  R = function (R) {
    l(b, R);
    var _,
      w,
      P = (_ = b, w = s(), function () {
        var t,
          n = u(_);
        if (w) {
          var c = u(this).constructor;
          t = Reflect.construct(n, arguments, c);
        } else t = n.apply(this, arguments);
        return f(this, t);
      });
    function b() {
      var t;
      c(this, b);
      for (var n = arguments.length, o = new Array(n), l = 0; l < n; l++) o[l] = arguments[l];
      return (t = P.call.apply(P, [this].concat(o)))._viewRef = null, t._captureRef = function (n) {
        t._viewRef = n;
      }, t;
    }
    return o(b, [{
      key: "setNativeProps",
      value: function (t) {
        var n = this._viewRef;
        n && n.setNativeProps(t);
      }
    }, {
      key: "render",
      value: function () {
        var c = this.props,
          o = c.children,
          l = c.style,
          f = c.imageStyle,
          u = c.imageRef,
          s = n(c, ["children", "style", "imageStyle", "imageRef"]);
        return v.createElement(p, {
          accessibilityIgnoresInvertColors: !0,
          style: l,
          ref: this._captureRef
        }, v.createElement(h, t({}, s, {
          style: [y.absoluteFill, {
            width: l.width,
            height: l.height
          }, f],
          ref: u
        })), o);
      }
    }]), b;
  }(v.Component);
m.exports = R;

}
