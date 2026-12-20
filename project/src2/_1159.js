/*!
 * module 1159
 * deps: [1160,1161,1162,995,1163,1102,1143]
 */
export default function __module_1159__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  s = r(d[2]),
  c = r(d[3]),
  u = r(d[4]),
  o = r(d[5]),
  f = r(d[6]);
function l(s, c, u, o) {
  var f = n(s),
    l = n(c);
  function p(n, t) {
    return y(n, t, u.slice(), o.slice());
  }
  return !t(function (n, s) {
    return !t(p, s, n);
  }, l, f);
}
function y(n, t, p, A) {
  if (u(n, t)) return !0;
  var v = f(n);
  if (v !== f(t)) return !1;
  if (null == n || null == t) return !1;
  if ('function' == typeof n['fantasy-land/equals'] || 'function' == typeof t['fantasy-land/equals']) return 'function' == typeof n['fantasy-land/equals'] && n['fantasy-land/equals'](t) && 'function' == typeof t['fantasy-land/equals'] && t['fantasy-land/equals'](n);
  if ('function' == typeof n.equals || 'function' == typeof t.equals) return 'function' == typeof n.equals && n.equals(t) && 'function' == typeof t.equals && t.equals(n);
  switch (v) {
    case 'Arguments':
    case 'Array':
    case 'Object':
      if ('function' == typeof n.constructor && 'Promise' === s(n.constructor)) return n === t;
      break;
    case 'Boolean':
    case 'Number':
    case 'String':
      if (typeof n != typeof t || !u(n.valueOf(), t.valueOf())) return !1;
      break;
    case 'Date':
      if (!u(n.valueOf(), t.valueOf())) return !1;
      break;
    case 'Error':
      return n.name === t.name && n.message === t.message;
    case 'RegExp':
      if (n.source !== t.source || n.global !== t.global || n.ignoreCase !== t.ignoreCase || n.multiline !== t.multiline || n.sticky !== t.sticky || n.unicode !== t.unicode) return !1;
  }
  for (var q = p.length - 1; q >= 0;) {
    if (p[q] === n) return A[q] === t;
    q -= 1;
  }
  switch (v) {
    case 'Map':
      return n.size === t.size && l(n.entries(), t.entries(), p.concat([n]), A.concat([t]));
    case 'Set':
      return n.size === t.size && l(n.values(), t.values(), p.concat([n]), A.concat([t]));
    case 'Arguments':
    case 'Array':
    case 'Object':
    case 'Boolean':
    case 'Number':
    case 'String':
    case 'Date':
    case 'Error':
    case 'RegExp':
    case 'Int8Array':
    case 'Uint8Array':
    case 'Uint8ClampedArray':
    case 'Int16Array':
    case 'Uint16Array':
    case 'Int32Array':
    case 'Uint32Array':
    case 'Float32Array':
    case 'Float64Array':
    case 'ArrayBuffer':
      break;
    default:
      return !1;
  }
  var b = o(n);
  if (b.length !== o(t).length) return !1;
  var h = p.concat([n]),
    k = A.concat([t]);
  for (q = b.length - 1; q >= 0;) {
    var O = b[q];
    if (!c(O, t) || !y(t[O], n[O], h, k)) return !1;
    q -= 1;
  }
  return !0;
}
m.exports = y;

}
