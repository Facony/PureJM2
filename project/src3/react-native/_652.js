/*!
 * module 652
 * deps: [653,654]
 */
export default function __module_652__(g,r,i,a,m,e,d) {
!function (t, n) {
  if ('function' == typeof define && define.amd) define(['exports', 'module', '../tongwen/tongwen-st.js', '../tongwen/tongwen-ts.js'], n);else if (void 0 !== e && void 0 !== m) n(e, m, r(d[0]), r(d[1]));else {
    var o = {
      exports: {}
    };
    n(o.exports, o, t.tongwenSt, t.tongwenTs), t.index = o.exports;
  }
}(this, function (t, n, o, s) {
  'use strict';

  function f(t) {
    return t && t.__esModule ? t : {
      default: t
    };
  }
  var u = f(o),
    l = f(s);
  n.exports = {
    sify: l.default,
    tify: u.default
  };
});
}
