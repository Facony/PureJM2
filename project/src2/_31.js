/*!
 * module 31
 * deps: []
 */
export default function __module_31__(g,r,i,a,m,e,d) {
m.exports = function (t, n, u) {
  var b,
    c = u.get,
    o = !1 !== u.enumerable,
    f = !1 !== u.writable,
    l = !1;
  function s(u) {
    b = u, l = !0, Object.defineProperty(t, n, {
      value: u,
      configurable: !0,
      enumerable: o,
      writable: f
    });
  }
  Object.defineProperty(t, n, {
    get: function () {
      return l || (l = !0, s(c())), b;
    },
    set: s,
    configurable: !0,
    enumerable: o
  });
};

}
