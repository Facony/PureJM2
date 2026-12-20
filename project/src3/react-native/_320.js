/*!
 * module 320
 * deps: [8,25,26,36,38,35,321,49,55,59]
 */
export default function __module_320__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  s = t(r(d[6]));
function f() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[7]);
var p = r(d[8]),
  h = r(d[9]),
  y = function (t) {
    (0, u.default)(C, t);
    var h,
      y,
      R = (h = C, y = f(), function () {
        var t,
          n = (0, l.default)(h);
        if (y) {
          var o = (0, l.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function C() {
      return (0, n.default)(this, C), R.apply(this, arguments);
    }
    return (0, o.default)(C, [{
      key: "render",
      value: function () {
        return console.warn('<InputAccessoryView> is only supported on iOS.'), 0 === p.Children.count(this.props.children) ? null : p.createElement(s.default, {
          style: [this.props.style, v.container],
          nativeID: this.props.nativeID,
          backgroundColor: this.props.backgroundColor
        }, this.props.children);
      }
    }]), C;
  }(p.Component),
  v = h.create({
    container: {
      position: 'absolute'
    }
  });
m.exports = y;

}
