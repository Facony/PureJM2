/*!
 * module 698
 * deps: [684,690,697]
 */
export default function __module_698__(g,r,i,a,m,e,d) {
var t, n;
t = this, n = function (t) {
  var n, o, c, f, s, h, u, p;
  return o = (n = t).lib, c = o.Base, f = o.WordArray, s = n.algo, h = s.SHA1, u = s.HMAC, p = s.PBKDF2 = c.extend({
    cfg: c.extend({
      keySize: 4,
      hasher: h,
      iterations: 1
    }),
    init: function (t) {
      this.cfg = this.cfg.extend(t);
    },
    compute: function (t, n) {
      for (var o = this.cfg, c = u.create(o.hasher, t), s = f.create(), h = f.create([1]), p = s.words, y = h.words, l = o.keySize, v = o.iterations; p.length < l;) {
        var B = c.update(n).finalize(h);
        c.reset();
        for (var w = B.words, x = w.length, z = B, S = 1; S < v; S++) {
          z = c.finalize(z), c.reset();
          for (var A = z.words, D = 0; D < x; D++) w[D] ^= A[D];
        }
        s.concat(B), y[0]++;
      }
      return s.sigBytes = 4 * l, s;
    }
  }), n.PBKDF2 = function (t, n, o) {
    return p.create(o).compute(t, n);
  }, t.PBKDF2;
}, "object" == typeof e ? m.exports = e = n(r(d[0]), r(d[1]), r(d[2])) : "function" == typeof define && define.amd ? define(["./core", "./sha1", "./hmac"], n) : n(t.CryptoJS);

}
