/*!
 * module 1051
 * deps: []
 */
export default function __module_1051__(g,r,i,a,m,e,d) {
!function (t, n) {
  'use strict';

  'object' == typeof m && m.exports ? m.exports = n() : 'function' == typeof define && define.amd ? define(n) : t.IPv6 = n(t);
}(this, function (t) {
  'use strict';

  var n = t && t.IPv6;
  return {
    best: function (t) {
      var n,
        f,
        o = t.toLowerCase().split(':'),
        s = o.length,
        c = 8;
      for ('' === o[0] && '' === o[1] && '' === o[2] ? (o.shift(), o.shift()) : '' === o[0] && '' === o[1] ? o.shift() : '' === o[s - 1] && '' === o[s - 2] && o.pop(), -1 !== o[(s = o.length) - 1].indexOf('.') && (c = 7), n = 0; n < s && '' !== o[n]; n++);
      if (n < c) for (o.splice(n, 1, '0000'); o.length < c;) o.splice(n, 0, '0000');
      for (var l = 0; l < c; l++) {
        f = o[l].split('');
        for (var p = 0; p < 3 && '0' === f[0] && f.length > 1; p++) f.splice(0, 1);
        o[l] = f.join('');
      }
      var h = -1,
        u = 0,
        v = 0,
        I = -1,
        P = !1;
      for (l = 0; l < c; l++) P ? '0' === o[l] ? v += 1 : (P = !1, v > u && (h = I, u = v)) : '0' === o[l] && (P = !0, I = l, v = 1);
      v > u && (h = I, u = v), u > 1 && o.splice(h, u, ''), s = o.length;
      var x = '';
      for ('' === o[0] && (x = ':'), l = 0; l < s && (x += o[l], l !== s - 1); l++) x += ':';
      return '' === o[s - 1] && (x += ':'), x;
    },
    noConflict: function () {
      return t.IPv6 === this && (t.IPv6 = n), this;
    }
  };
});

}
