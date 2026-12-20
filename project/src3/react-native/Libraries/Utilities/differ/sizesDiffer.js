/*!
 * module 77
 * deps: [49,66,67]
 */
export default function __module_77__(g,r,i,a,m,e,d) {
'use strict';

r(d[0]);
var n = r(d[1]);
m.exports = function (t) {
  if (void 0 === t || null === t) return t;
  var o = n(t);
  if (null !== o && void 0 !== o) {
    if ('object' == typeof o) {
      var u = (0, r(d[2]).processColorObject)(o);
      if (null != u) return u;
    }
    return 'number' != typeof o ? null : (o = (o << 24 | o >>> 8) >>> 0, o |= 0);
  }
};
}
