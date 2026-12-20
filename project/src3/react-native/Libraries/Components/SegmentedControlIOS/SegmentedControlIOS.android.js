/*!
 * module 341
 * deps: [25,26,36,38,35,55,59,212,83]
 */
export default function __module_341__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  u = r(d[4]);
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
var l = r(d[5]),
  s = r(d[6]),
  p = r(d[7]),
  y = r(d[8]),
  h = function (s) {
    o(R, s);
    var h,
      b,
      C = (h = R, b = f(), function () {
        var t,
          n = u(h);
        if (b) {
          var o = u(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function R() {
      return t(this, R), C.apply(this, arguments);
    }
    return n(R, [{
      key: "render",
      value: function () {
        return l.createElement(y, {
          style: [v.dummy, this.props.style]
        }, l.createElement(p, {
          style: v.text
        }, "SegmentedControlIOS is not supported on this platform!"));
      }
    }]), R;
  }(l.Component),
  v = s.create({
    dummy: {
      width: 120,
      height: 50,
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
