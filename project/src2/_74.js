/*!
 * module 74
 * deps: [45]
 */
export default function __module_74__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]);
m.exports = function (t, o) {
  return function (c, s, u) {
    g.RN$Bridgeless || n.getViewManagerConfig(u) || void 0 === c[s] || console.warn("`" + s + "` supplied to `" + u + "` has been deprecated. " + o);
    for (var p = arguments.length, f = new Array(p > 3 ? p - 3 : 0), l = 3; l < p; l++) f[l - 3] = arguments[l];
    return t.apply(void 0, [c, s, u].concat(f));
  };
};
}
