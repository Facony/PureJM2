/*!
 * module 120
 * deps: []
 */
export default function __module_120__(g,r,i,a,m,e,d) {
function n() {}
var t = null,
  o = {};
function u(n) {
  try {
    return n.then;
  } catch (n) {
    return t = n, o;
  }
}
function f(n, u) {
  try {
    return n(u);
  } catch (n) {
    return t = n, o;
  }
}
function c(n, u, f) {
  try {
    n(u, f);
  } catch (n) {
    return t = n, o;
  }
}
function _(t) {
  if ('object' != typeof this) throw new TypeError('Promises must be constructed via new');
  if ('function' != typeof t) throw new TypeError('Promise constructor\'s argument is not a function');
  this._U = 0, this._V = 0, this._W = null, this._X = null, t !== n && X(t, this);
}
function s(t, o, u) {
  return new t.constructor(function (f, c) {
    var s = new _(n);
    s.then(f, c), l(t, new w(o, u, s));
  });
}
function l(n, t) {
  for (; 3 === n._V;) n = n._W;
  if (_._Y && _._Y(n), 0 === n._V) return 0 === n._U ? (n._U = 1, void (n._X = t)) : 1 === n._U ? (n._U = 2, void (n._X = [n._X, t])) : void n._X.push(t);
  h(n, t);
}
function h(n, u) {
  setImmediate(function () {
    var c = 1 === n._V ? u.onFulfilled : u.onRejected;
    if (null !== c) {
      var _ = f(c, n._W);
      _ === o ? v(u.promise, t) : p(u.promise, _);
    } else 1 === n._V ? p(u.promise, n._W) : v(u.promise, n._W);
  });
}
function p(n, f) {
  if (f === n) return v(n, new TypeError('A promise cannot be resolved with itself.'));
  if (f && ('object' == typeof f || 'function' == typeof f)) {
    var c = u(f);
    if (c === o) return v(n, t);
    if (c === n.then && f instanceof _) return n._V = 3, n._W = f, void y(n);
    if ('function' == typeof c) return void X(c.bind(f), n);
  }
  n._V = 1, n._W = f, y(n);
}
function v(n, t) {
  n._V = 2, n._W = t, _._Z && _._Z(n, t), y(n);
}
function y(n) {
  if (1 === n._U && (l(n, n._X), n._X = null), 2 === n._U) {
    for (var t = 0; t < n._X.length; t++) l(n, n._X[t]);
    n._X = null;
  }
}
function w(n, t, o) {
  this.onFulfilled = 'function' == typeof n ? n : null, this.onRejected = 'function' == typeof t ? t : null, this.promise = o;
}
function X(n, u) {
  var f = !1,
    _ = c(n, function (n) {
      f || (f = !0, p(u, n));
    }, function (n) {
      f || (f = !0, v(u, n));
    });
  f || _ !== o || (f = !0, v(u, t));
}
m.exports = _, _._Y = null, _._Z = null, _._0 = n, _.prototype.then = function (t, o) {
  if (this.constructor !== _) return s(this, t, o);
  var u = new _(n);
  return l(this, new w(t, o, u)), u;
};

}
