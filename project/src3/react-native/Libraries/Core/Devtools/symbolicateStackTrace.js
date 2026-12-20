/*!
 * module 102
 * deps: [8,103,12,105,106,107]
 */
export default function __module_102__(g,r,i,a,m,e,d) {
var t,
  n = r(d[0]),
  s = n(r(d[1])),
  u = n(r(d[2])),
  l = n(r(d[3])),
  o = r(d[4]);
m.exports = function (n) {
  var c, f, p, h, w, b;
  return s.default.async(function (v) {
    for (;;) switch (v.prev = v.next) {
      case 0:
        if (t || (t = g.fetch || r(d[5]).fetch), (c = o()).bundleLoadedFromServer) {
          v.next = 4;
          break;
        }
        throw new Error('Bundle was not loaded from the packager');
      case 4:
        return f = n, p = l.default.getConstants(), (h = p.scriptURL) && (w = !1, f = n.map(function (t) {
          return null == t.file ? t : w || (n = t.file, /^http/.test(n) || !/[\\/]/.test(n)) ? (w = !0, t) : (0, u.default)({}, t, {
            file: h
          });
          var n;
        })), v.next = 9, s.default.awrap(t(c.url + 'symbolicate', {
          method: 'POST',
          body: JSON.stringify({
            stack: f
          })
        }));
      case 9:
        return b = v.sent, v.next = 12, s.default.awrap(b.json());
      case 12:
        return v.abrupt("return", v.sent);
      case 13:
      case "end":
        return v.stop();
    }
  }, null, null, null, Promise);
};

}
