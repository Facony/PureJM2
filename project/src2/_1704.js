/*!
 * module 1704
 * deps: [1,155,156,157,159,162,55]
 */
export default function __module_1704__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5]));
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
var p = function (t) {
  (0, o.default)(y, t);
  var p,
    s,
    v = (p = y, s = l(), function () {
      var t,
        n = (0, c.default)(p);
      if (s) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function y() {
    var t;
    (0, n.default)(this, y);
    for (var u = arguments.length, o = new Array(u), f = 0; f < u; f++) o[f] = arguments[f];
    return (t = v.call.apply(v, [this].concat(o))).setNativeProps = function () {
      var n = t.props.parent;
      n && n.forceUpdate();
    }, t;
  }
  return (0, u.default)(y, [{
    key: "render",
    value: function () {
      return null;
    }
  }]), y;
}(r(d[6]).Component);
e.default = p, p.displayName = 'Stop';
}
