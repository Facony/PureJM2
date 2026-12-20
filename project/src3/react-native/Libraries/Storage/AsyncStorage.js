/*!
 * module 373
 * deps: [8,13,374,3]
 */
export default function __module_373__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = u.default,
  s = {
    _getRequests: [],
    _getKeys: [],
    _immediate: null,
    getItem: function (t, n) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (u, l) {
        o.multiGet([t], function (t, o) {
          var s = o && o[0] && o[0][1] ? o[0][1] : null,
            f = c(t);
          n && n(f && f[0], s), f ? l(f[0]) : u(s);
        });
      });
    },
    setItem: function (t, n, u) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (l, s) {
        o.multiSet([[t, n]], function (t) {
          var n = c(t);
          u && u(n && n[0]), n ? s(n[0]) : l(null);
        });
      });
    },
    removeItem: function (t, n) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (u, l) {
        o.multiRemove([t], function (t) {
          var o = c(t);
          n && n(o && o[0]), o ? l(o[0]) : u(null);
        });
      });
    },
    mergeItem: function (t, n, u) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (l, s) {
        o.multiMerge([[t, n]], function (t) {
          var n = c(t);
          u && u(n && n[0]), n ? s(n[0]) : l(null);
        });
      });
    },
    clear: function (t) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (n, u) {
        o.clear(function (l) {
          t && t(f(l)), l && f(l) ? u(f(l)) : n(null);
        });
      });
    },
    getAllKeys: function (t) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (n, u) {
        o.getAllKeys(function (l, o) {
          t && t(f(l), o), l ? u(f(l)) : n(o);
        });
      });
    },
    flushGetRequests: function () {
      var t = this._getRequests,
        u = this._getKeys;
      this._getRequests = [], this._getKeys = [], (0, l.default)(o, 'RCTAsyncStorage not available'), o.multiGet(u, function (u, l) {
        var o = {};
        l && l.forEach(function (t) {
          var u = (0, n.default)(t, 2),
            l = u[0],
            s = u[1];
          return o[l] = s, s;
        });
        for (var s = t.length, c = 0; c < s; c++) {
          var f = t[c],
            v = f.keys.map(function (t) {
              return [t, o[t]];
            });
          f.callback && f.callback(null, v), f.resolve && f.resolve(v);
        }
      });
    },
    multiGet: function (t, n) {
      var u = this;
      this._immediate || (this._immediate = setImmediate(function () {
        u._immediate = null, u.flushGetRequests();
      }));
      var l = {
          keys: t,
          callback: n,
          keyIndex: this._getKeys.length,
          resolve: null,
          reject: null
        },
        o = new Promise(function (t, n) {
          l.resolve = t, l.reject = n;
        });
      return this._getRequests.push(l), t.forEach(function (t) {
        -1 === u._getKeys.indexOf(t) && u._getKeys.push(t);
      }), o;
    },
    multiSet: function (t, n) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (u, l) {
        o.multiSet(t, function (t) {
          var o = c(t);
          n && n(o), o ? l(o) : u(null);
        });
      });
    },
    multiRemove: function (t, n) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (u, l) {
        o.multiRemove(t, function (t) {
          var o = c(t);
          n && n(o), o ? l(o) : u(null);
        });
      });
    },
    multiMerge: function (t, n) {
      return (0, l.default)(o, 'RCTAsyncStorage not available'), new Promise(function (u, l) {
        o.multiMerge(t, function (t) {
          var o = c(t);
          n && n(o), o ? l(o) : u(null);
        });
      });
    }
  };
function c(t) {
  return t ? (Array.isArray(t) ? t : [t]).map(function (t) {
    return f(t);
  }) : null;
}
function f(t) {
  if (!t) return null;
  var n = new Error(t.message);
  return n.key = t.key, n;
}
o.multiMerge || (delete s.mergeItem, delete s.multiMerge), m.exports = s;

}
