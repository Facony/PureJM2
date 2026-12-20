/*!
 * module 339
 * deps: [25,26,36,38,35,55,59,212,83]
 */
export default function __module_339__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  u = r(d[4]);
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
var f = r(d[5]),
  l = r(d[6]),
  p = r(d[7]),
  y = r(d[8]),
  h = function (l) {
    o(x, l);
    var h,
      b,
      R = (h = x, b = s(), function () {
        var t,
          n = u(h);
        if (b) {
          var o = u(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function x() {
      return t(this, x), R.apply(this, arguments);
    }
    return n(x, [{
      key: "render",
      value: function () {
        return f.createElement(y, {
          style: [v.dummy, this.props.style]
        }, f.createElement(p, {
          style: v.text
        }, "ProgressViewIOS is not supported on this platform!"));
      }
    }]), x;
  }(f.Component),
  v = l.create({
    dummy: {
      width: 120,
      height: 20,
      backgroundColor: '#ffbcbc',
      borderWidth: 1,
      borderColor: 'red',
      alignItems: 'center',
      justifyContent: 'center'
    },
    text: {
      color: '#333333',
      margin: 5,
      fontSize: 10
    }
  });
m.exports = h;

}
