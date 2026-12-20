/*!
 * module 402
 * deps: [8,13,61,55]
 */
export default function __module_402__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var t = (0, f.useState)(function () {
      return u.default.get('window');
    }),
    c = (0, n.default)(t, 2),
    o = c[0],
    l = c[1];
  return (0, f.useEffect)(function () {
    function t(t) {
      var n = t.window;
      o.width === n.width && o.height === n.height && o.scale === n.scale && o.fontScale === n.fontScale || l(n);
    }
    return u.default.addEventListener('change', t), t({
      window: u.default.get('window')
    }), function () {
      u.default.removeEventListener('change', t);
    };
  }, [o]), o;
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = r(d[3]);

}
