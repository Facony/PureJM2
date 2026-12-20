/*!
 * module 313
 * deps: [25,26,36,38,35,55,59,212,83]
 */
export default function __module_313__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  c = r(d[2]),
  o = r(d[3]),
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
var s = r(d[5]),
  l = r(d[6]),
  p = r(d[7]),
  y = r(d[8]),
  h = function (l) {
    c(b, l);
    var h,
      v,
      P = (h = b, v = f(), function () {
        var t,
          n = u(h);
        if (v) {
          var c = u(this).constructor;
          t = Reflect.construct(n, arguments, c);
        } else t = n.apply(this, arguments);
        return o(this, t);
      });
    function b() {
      return t(this, b), P.apply(this, arguments);
    }
    return n(b, [{
      key: "render",
      value: function () {
        return s.createElement(y, {
          style: [k.dummyDatePickerIOS, this.props.style]
        }, s.createElement(p, {
          style: k.datePickerText
        }, "DatePickerIOS is not supported on this platform!"));
      }
    }]), b;
  }(s.Component),
  k = l.create({
    dummyDatePickerIOS: {
      height: 100,
      width: 300,
      backgroundColor: '#ffbcbc',
      borderWidth: 1,
      borderColor: 'red',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 10
    },
    datePickerText: {
      color: '#333333',
      margin: 20
    }
  });
m.exports = h;

}
