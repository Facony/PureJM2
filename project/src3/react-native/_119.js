/*!
 * module 119
 * deps: [120]
 */
export default function __module_119__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]);
m.exports = n;
var t = y(!0),
  o = y(!1),
  f = y(null),
  u = y(void 0),
  c = y(0),
  l = y('');
function y(t) {
  var o = new n(n._0);
  return o._V = 1, o._W = t, o;
}
n.resolve = function (p) {
  if (p instanceof n) return p;
  if (null === p) return f;
  if (void 0 === p) return u;
  if (!0 === p) return t;
  if (!1 === p) return o;
  if (0 === p) return c;
  if ('' === p) return l;
  if ('object' == typeof p || 'function' == typeof p) try {
    var h = p.then;
    if ('function' == typeof h) return new n(h.bind(p));
  } catch (t) {
    return new n(function (n, o) {
      o(t);
    });
  }
  return y(p);
};
var p = function (n) {
  return 'function' == typeof Array.from ? (p = Array.from, Array.from(n)) : (p = function (n) {
    return Array.prototype.slice.call(n);
  }, Array.prototype.slice.call(n));
};
n.all = function (t) {
  var o = p(t);
  return new n(function (t, f) {
    if (0 === o.length) return t([]);
    var u = o.length;
    function c(l, y) {
      if (y && ('object' == typeof y || 'function' == typeof y)) {
        if (y instanceof n && y.then === n.prototype.then) {
          for (; 3 === y._V;) y = y._W;
          return 1 === y._V ? c(l, y._W) : (2 === y._V && f(y._W), void y.then(function (n) {
            c(l, n);
          }, f));
        }
        var p = y.then;
        if ('function' == typeof p) return void new n(p.bind(y)).then(function (n) {
          c(l, n);
        }, f);
      }
      o[l] = y, 0 == --u && t(o);
    }
    for (var l = 0; l < o.length; l++) c(l, o[l]);
  });
}, n.reject = function (t) {
  return new n(function (n, o) {
    o(t);
  });
}, n.race = function (t) {
  return new n(function (o, f) {
    p(t).forEach(function (t) {
      n.resolve(t).then(o, f);
    });
  });
}, n.prototype.catch = function (n) {
  return this.then(null, n);
};
}
