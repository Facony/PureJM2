/*!
 * module 2078
 * deps: []
 */
export default function __module_2078__(g,r,i,a,m,e,d) {
var t = 'Expected a function',
  n = NaN,
  o = '[object Symbol]',
  u = /^\s+|\s+$/g,
  f = /^[-+]0x[0-9a-f]+$/i,
  c = /^0b[01]+$/i,
  s = /^0o[0-7]+$/i,
  v = parseInt,
  l = 'object' == typeof g && g && g.Object === Object && g,
  p = 'object' == typeof self && self && self.Object === Object && self,
  b = l || p || Function('return this')(),
  y = Object.prototype.toString,
  j = Math.max,
  O = Math.min,
  h = function () {
    return b.Date.now();
  };
function x(t) {
  var n = typeof t;
  return !!t && ('object' == n || 'function' == n);
}
function T(t) {
  return !!t && 'object' == typeof t;
}
function $(t) {
  return 'symbol' == typeof t || T(t) && y.call(t) == o;
}
function w(t) {
  if ('number' == typeof t) return t;
  if ($(t)) return n;
  if (x(t)) {
    var o = 'function' == typeof t.valueOf ? t.valueOf() : t;
    t = x(o) ? o + '' : o;
  }
  if ('string' != typeof t) return 0 === t ? t : +t;
  t = t.replace(u, '');
  var l = c.test(t);
  return l || s.test(t) ? v(t.slice(2), l ? 2 : 8) : f.test(t) ? n : +t;
}
m.exports = function (n, o, u) {
  var f,
    c,
    s,
    v,
    l,
    p,
    b = 0,
    y = !1,
    T = !1,
    $ = !0;
  if ('function' != typeof n) throw new TypeError(t);
  function E(t) {
    var o = f,
      u = c;
    return f = c = void 0, b = t, v = n.apply(u, o);
  }
  function M(t) {
    return b = t, l = setTimeout(W, o), y ? E(t) : v;
  }
  function N(t) {
    var n = o - (t - p);
    return T ? O(n, s - (t - b)) : n;
  }
  function S(t) {
    var n = t - p;
    return void 0 === p || n >= o || n < 0 || T && t - b >= s;
  }
  function W() {
    var t = h();
    if (S(t)) return _(t);
    l = setTimeout(W, N(t));
  }
  function _(t) {
    return l = void 0, $ && f ? E(t) : (f = c = void 0, v);
  }
  function D() {
    var t = h(),
      n = S(t);
    if (f = arguments, c = this, p = t, n) {
      if (void 0 === l) return M(p);
      if (T) return l = setTimeout(W, o), E(p);
    }
    return void 0 === l && (l = setTimeout(W, o)), v;
  }
  return o = w(o) || 0, x(u) && (y = !!u.leading, s = (T = 'maxWait' in u) ? j(w(u.maxWait) || 0, o) : s, $ = 'trailing' in u ? !!u.trailing : $), D.cancel = function () {
    void 0 !== l && clearTimeout(l), b = 0, f = p = c = l = void 0;
  }, D.flush = function () {
    return void 0 === l ? v : _(h());
  }, D;
};
}
