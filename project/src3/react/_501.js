/*!
 * module 501
 * deps: [1,55,499]
 */
export default function __module_501__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var u = (0, o.default)();
  if (void 0 !== arguments[1]) {
    console.error("You passed a second argument to 'useFocusEffect', but it only accepts one argument. If you want to pass a dependency array, you can use 'React.useCallback':\n\nuseFocusEffect(\n  React.useCallback(() => {\n    // Your code here\n  }, [depA, depB])\n);\n\nSee usage guide: https://reactnavigation.org/docs/5.x/use-focus-effect");
  }
  n.useEffect(function () {
    var n,
      o = !1,
      c = function () {
        var n = t();
        if (void 0 === n || 'function' == typeof n) return n;
      };
    u.isFocused() && (n = c(), o = !0);
    var f = u.addListener('focus', function () {
        o || (void 0 !== n && n(), n = c(), o = !0);
      }),
      s = u.addListener('blur', function () {
        void 0 !== n && n(), n = void 0, o = !1;
      });
    return function () {
      void 0 !== n && n(), f(), s();
    };
  }, [t, u]);
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = u(n);
    if (o && o.has(t)) return o.get(t);
    var c = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, s) : null;
      p && (p.get || p.set) ? Object.defineProperty(c, s, p) : c[s] = t[s];
    }
    c.default = t, o && o.set(t, c);
    return c;
  }(r(d[1])),
  o = t(r(d[2]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
}
