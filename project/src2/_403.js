/*!
 * module 403
 * deps: [8,404,49]
 */
export default function __module_403__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0])(r(d[1])),
  n = (r(d[2]), 400);
var o = {
  vibrate: function () {
    var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n,
      u = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if ('number' == typeof o) t.default.vibrate(o);else {
      if (!Array.isArray(o)) throw new Error('Vibration pattern should be a number or array');
      t.default.vibrateByPattern(o, u ? 0 : -1);
    }
  },
  cancel: function () {
    t.default.cancel();
  }
};
m.exports = o;
}
