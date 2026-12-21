/*!
 * module 825
 * deps: [55,441]
 */
export default function __module_825__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.navigate = function (b, c, f) {
      var h,
        j = {
          name: b,
          params: c,
        };
      f && (j.key = f), null == (h = o.current) || h.navigate(j);
    }),
    (e.goBack = function () {
      var b;
      null == (b = o.current) || b.goBack();
    }),
    (e.setParams = function (b) {
      var c;
      null == (c = o.current) || c.setParams(b);
    }),
    (e.addListener = function (b, c) {
      var f;
      null == (f = o.current) || f.addListener(b, c);
    }),
    (e.push = function () {
      var b;
      null == (b = o.current) ||
        b.dispatch(n.StackActions.push.apply(n.StackActions, arguments));
    }),
    (e.navigationRef = void 0);
  var t = (function (b, c) {
      if (!c && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var f = u(c);
      if (f && f.has(b)) return f.get(b);
      var h = {},
        j = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var k in b)
        if ("default" !== k && Object.prototype.hasOwnProperty.call(b, k)) {
          var l = j ? Object.getOwnPropertyDescriptor(b, k) : null;
          l && (l.get || l.set) ? Object.defineProperty(h, k, l) : (h[k] = b[k]);
        }
      (h.default = b), f && f.set(b, h);
      return h;
    })(r(d[0])),
    n = r(d[1]);
  function u(b) {
    if ("function" != typeof WeakMap) return null;
    var c = new WeakMap(),
      f = new WeakMap();
    return (u = function (h) {
      return h ? f : c;
    })(b);
  }
  var o = t.createRef();
  e.navigationRef = o;
}
