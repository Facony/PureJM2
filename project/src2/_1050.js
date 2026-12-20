/*!
 * module 1050
 * deps: []
 */
export default function __module_1050__(g,r,i,a,m,e,d) {
!function (n) {
  var o = 'object' == typeof e && e && !e.nodeType && e,
    t = 'object' == typeof m && m && !m.nodeType && m,
    f = 'object' == typeof g && g;
  f.global !== f && f.window !== f && f.self !== f || (n = f);
  var u,
    c,
    l = 2147483647,
    s = 36,
    p = 1,
    h = 26,
    v = 38,
    w = 700,
    y = 72,
    x = 128,
    C = '-',
    b = /^xn--/,
    j = /[^\x20-\x7E]/,
    A = /[\x2E\u3002\uFF0E\uFF61]/g,
    I = {
      overflow: 'Overflow: input needs wider integers to process',
      'not-basic': 'Illegal input >= 0x80 (not a basic code point)',
      'invalid-input': 'Invalid input'
    },
    E = 35,
    F = Math.floor,
    O = String.fromCharCode;
  function S(n) {
    throw new RangeError(I[n]);
  }
  function T(n, o) {
    for (var t = n.length, f = []; t--;) f[t] = o(n[t]);
    return f;
  }
  function _(n, o) {
    var t = n.split('@'),
      f = '';
    return t.length > 1 && (f = t[0] + '@', n = t[1]), f + T((n = n.replace(A, '.')).split('.'), o).join('.');
  }
  function L(n) {
    for (var o, t, f = [], u = 0, c = n.length; u < c;) (o = n.charCodeAt(u++)) >= 55296 && o <= 56319 && u < c ? 56320 == (64512 & (t = n.charCodeAt(u++))) ? f.push(((1023 & o) << 10) + (1023 & t) + 65536) : (f.push(o), u--) : f.push(o);
    return f;
  }
  function M(n) {
    return T(n, function (n) {
      var o = '';
      return n > 65535 && (o += O((n -= 65536) >>> 10 & 1023 | 55296), n = 56320 | 1023 & n), o += O(n);
    }).join('');
  }
  function P(n, o) {
    return n + 22 + 75 * (n < 26) - ((0 != o) << 5);
  }
  function R(n, o, t) {
    var f = 0;
    for (n = t ? F(n / w) : n >> 1, n += F(n / o); n > 455; f += s) n = F(n / E);
    return F(f + 36 * n / (n + v));
  }
  function U(n) {
    var o,
      t,
      f,
      u,
      c,
      v,
      w,
      b,
      j,
      A,
      I,
      E = [],
      O = n.length,
      T = 0,
      _ = x,
      L = y;
    for ((t = n.lastIndexOf(C)) < 0 && (t = 0), f = 0; f < t; ++f) n.charCodeAt(f) >= 128 && S('not-basic'), E.push(n.charCodeAt(f));
    for (u = t > 0 ? t + 1 : 0; u < O;) {
      for (c = T, v = 1, w = s; u >= O && S('invalid-input'), ((b = (I = n.charCodeAt(u++)) - 48 < 10 ? I - 22 : I - 65 < 26 ? I - 65 : I - 97 < 26 ? I - 97 : s) >= s || b > F((l - T) / v)) && S('overflow'), T += b * v, !(b < (j = w <= L ? p : w >= L + h ? h : w - L)); w += s) v > F(l / (A = s - j)) && S('overflow'), v *= A;
      L = R(T - c, o = E.length + 1, 0 == c), F(T / o) > l - _ && S('overflow'), _ += F(T / o), T %= o, E.splice(T++, 0, _);
    }
    return M(E);
  }
  function k(n) {
    var o,
      t,
      f,
      u,
      c,
      v,
      w,
      b,
      j,
      A,
      I,
      E,
      T,
      _,
      M,
      U = [];
    for (E = (n = L(n)).length, o = x, t = 0, c = y, v = 0; v < E; ++v) (I = n[v]) < 128 && U.push(O(I));
    for (f = u = U.length, u && U.push(C); f < E;) {
      for (w = l, v = 0; v < E; ++v) (I = n[v]) >= o && I < w && (w = I);
      for (w - o > F((l - t) / (T = f + 1)) && S('overflow'), t += (w - o) * T, o = w, v = 0; v < E; ++v) if ((I = n[v]) < o && ++t > l && S('overflow'), I == o) {
        for (b = t, j = s; !(b < (A = j <= c ? p : j >= c + h ? h : j - c)); j += s) M = b - A, _ = s - A, U.push(O(P(A + M % _, 0))), b = F(M / _);
        U.push(O(P(b, 0))), c = R(t, T, f == u), t = 0, ++f;
      }
      ++t, ++o;
    }
    return U.join('');
  }
  if (u = {
    version: '1.3.2',
    ucs2: {
      decode: L,
      encode: M
    },
    decode: U,
    encode: k,
    toASCII: function (n) {
      return _(n, function (n) {
        return j.test(n) ? 'xn--' + k(n) : n;
      });
    },
    toUnicode: function (n) {
      return _(n, function (n) {
        return b.test(n) ? U(n.slice(4).toLowerCase()) : n;
      });
    }
  }, 'function' == typeof define && 'object' == typeof define.amd && define.amd) define('punycode', function () {
    return u;
  });else if (o && t) {
    if (m.exports == o) t.exports = u;else for (c in u) u.hasOwnProperty(c) && (o[c] = u[c]);
  } else n.punycode = u;
}(this);

}
