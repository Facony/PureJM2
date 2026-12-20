/*!
 * module 687
 * deps: [684]
 */
export default function __module_687__(g,r,i,a,m,e,d) {
var n, t;
n = this, t = function (n) {
  return function () {
    var t = n,
      o = t.lib.WordArray,
      f = t.enc;
    f.Utf16 = f.Utf16BE = {
      stringify: function (n) {
        for (var t = n.words, o = n.sigBytes, f = [], c = 0; c < o; c += 2) {
          var u = t[c >>> 2] >>> 16 - c % 4 * 8 & 65535;
          f.push(String.fromCharCode(u));
        }
        return f.join('');
      },
      parse: function (n) {
        for (var t = n.length, f = [], c = 0; c < t; c++) f[c >>> 1] |= n.charCodeAt(c) << 16 - c % 2 * 16;
        return o.create(f, 2 * t);
      }
    };
    function c(n) {
      return n << 8 & 4278255360 | n >>> 8 & 16711935;
    }
    f.Utf16LE = {
      stringify: function (n) {
        for (var t = n.words, o = n.sigBytes, f = [], u = 0; u < o; u += 2) {
          var s = c(t[u >>> 2] >>> 16 - u % 4 * 8 & 65535);
          f.push(String.fromCharCode(s));
        }
        return f.join('');
      },
      parse: function (n) {
        for (var t = n.length, f = [], u = 0; u < t; u++) f[u >>> 1] |= c(n.charCodeAt(u) << 16 - u % 2 * 16);
        return o.create(f, 2 * t);
      }
    };
  }(), n.enc.Utf16;
}, "object" == typeof e ? m.exports = e = t(r(d[0])) : "function" == typeof define && define.amd ? define(["./core"], t) : t(n.CryptoJS);

}
