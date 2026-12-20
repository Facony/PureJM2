/*!
 * module 699
 * deps: [684,690,697]
 */
export default function __module_699__(g,r,i,a,m,e,d) {
var t, n;
t = this, n = function (t) {
  var n, o, c, f, s, u, h;
  return o = (n = t).lib, c = o.Base, f = o.WordArray, s = n.algo, u = s.MD5, h = s.EvpKDF = c.extend({
    cfg: c.extend({
      keySize: 4,
      hasher: u,
      iterations: 1
    }),
    init: function (t) {
      this.cfg = this.cfg.extend(t);
    },
    compute: function (t, n) {
      for (var o = this.cfg, c = o.hasher.create(), s = f.create(), u = s.words, h = o.keySize, p = o.iterations; u.length < h;) {
        v && c.update(v);
        var v = c.update(t).finalize(n);
        c.reset();
        for (var y = 1; y < p; y++) v = c.finalize(v), c.reset();
        s.concat(v);
      }
      return s.sigBytes = 4 * h, s;
    }
  }), n.EvpKDF = function (t, n, o) {
    return h.create(o).compute(t, n);
  }, t.EvpKDF;
}, "object" == typeof e ? m.exports = e = n(r(d[0]), r(d[1]), r(d[2])) : "function" == typeof define && define.amd ? define(["./core", "./sha1", "./hmac"], n) : n(t.CryptoJS);

}
