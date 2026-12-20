/*!
 * module 331
 * deps: [25,26,36,38,35,332,335,49,55,324]
 */
export default function __module_331__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  u = r(d[3]),
  c = r(d[4]);
function f(t) {
  var n = l();
  return function () {
    var o,
      f = c(t);
    if (n) {
      var l = c(this).constructor;
      o = Reflect.construct(f, arguments, l);
    } else o = f.apply(this, arguments);
    return u(this, o);
  };
}
function l() {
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
  p = (r(d[6]), r(d[7]), r(d[8])),
  h = (r(d[9]), function (u) {
    o(l, u);
    var c = f(l);
    function l() {
      return t(this, l), c.apply(this, arguments);
    }
    return n(l, [{
      key: "render",
      value: function () {
        throw null;
      }
    }]), l;
  }(p.Component)),
  v = function (u) {
    o(l, u);
    var c = f(l);
    function l() {
      return t(this, l), c.apply(this, arguments);
    }
    return n(l, [{
      key: "render",
      value: function () {
        return p.createElement(s, this.props, this.props.children);
      }
    }]), l;
  }(p.Component);
v.MODE_DIALOG = "dialog", v.MODE_DROPDOWN = 'dropdown', v.Item = h, v.defaultProps = {
  mode: "dialog"
}, m.exports = v;

}
