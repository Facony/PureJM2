/*!
 * module 2120
 * deps: []
 */
export default function __module_2120__(g,r,i,a,m,e,d) {
!function (n) {
  var t,
    o,
    u,
    f = String.fromCharCode;
  function c(n) {
    for (var t, o, u = [], f = 0, c = n.length; f < c;) (t = n.charCodeAt(f++)) >= 55296 && t <= 56319 && f < c ? 56320 == (64512 & (o = n.charCodeAt(f++))) ? u.push(((1023 & t) << 10) + (1023 & o) + 65536) : (u.push(t), f--) : u.push(t);
    return u;
  }
  function h(n) {
    for (var t, o = n.length, u = -1, c = ''; ++u < o;) (t = n[u]) > 65535 && (c += f((t -= 65536) >>> 10 & 1023 | 55296), t = 56320 | 1023 & t), c += f(t);
    return c;
  }
  function v(n) {
    if (n >= 55296 && n <= 57343) throw Error('Lone surrogate U+' + n.toString(16).toUpperCase() + ' is not a scalar value');
  }
  function l(n, t) {
    return f(n >> t & 63 | 128);
  }
  function s(n) {
    if (0 == (4294967168 & n)) return f(n);
    var t = '';
    return 0 == (4294965248 & n) ? t = f(n >> 6 & 31 | 192) : 0 == (4294901760 & n) ? (v(n), t = f(n >> 12 & 15 | 224), t += l(n, 6)) : 0 == (4292870144 & n) && (t = f(n >> 18 & 7 | 240), t += l(n, 12), t += l(n, 6)), t += f(63 & n | 128);
  }
  function w() {
    if (u >= o) throw Error('Invalid byte index');
    var n = 255 & t[u];
    if (u++, 128 == (192 & n)) return 63 & n;
    throw Error('Invalid continuation byte');
  }
  function E() {
    var n, f;
    if (u > o) throw Error('Invalid byte index');
    if (u == o) return !1;
    if (n = 255 & t[u], u++, 0 == (128 & n)) return n;
    if (192 == (224 & n)) {
      if ((f = (31 & n) << 6 | w()) >= 128) return f;
      throw Error('Invalid continuation byte');
    }
    if (224 == (240 & n)) {
      if ((f = (15 & n) << 12 | w() << 6 | w()) >= 2048) return v(f), f;
      throw Error('Invalid continuation byte');
    }
    if (240 == (248 & n) && (f = (7 & n) << 18 | w() << 12 | w() << 6 | w()) >= 65536 && f <= 1114111) return f;
    throw Error('Invalid UTF-8 detected');
  }
  n.version = '3.0.0', n.encode = function (n) {
    for (var t = c(n), o = t.length, u = -1, f = ''; ++u < o;) f += s(t[u]);
    return f;
  }, n.decode = function (n) {
    t = c(n), o = t.length, u = 0;
    for (var f, v = []; !1 !== (f = E());) v.push(f);
    return h(v);
  };
}(void 0 === e ? this.utf8 = {} : e);
}
