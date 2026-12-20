/*!
 * module 425
 * deps: []
 */
export default function __module_425__(g,r,i,a,m,e,d) {
"use strict";

e.__esModule = !0, e.default = function (n, t) {
  var u = {},
    o = function (o) {
      var f = n[o];
      'function' == typeof f && (u[o] = function () {
        return t(f.apply(void 0, arguments));
      });
    };
  for (var f in n) o(f);
  return u;
};
}
