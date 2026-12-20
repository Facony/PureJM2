/*!
 * module 359
 * deps: [8,13,25,26,360,361,32,362]
 */
export default function __module_359__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5]));
function s(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = f(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var u = 0;
    return function () {
      return u >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[u++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function f(t, n) {
  if (t) {
    if ("string" == typeof t) return v(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? v(t, n) : void 0;
  }
}
function v(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var y = r(d[6]);
function b() {
  p.addFileSource('react_hierarchy.txt', function () {
    return r(d[7])();
  });
}
var p = function () {
  function t() {
    (0, o.default)(this, t);
  }
  return (0, u.default)(t, null, [{
    key: "_maybeInit",
    value: function () {
      t._subscription || (t._subscription = y.addListener('collectBugExtraData', t.collectExtraData, null), b()), t._redboxSubscription || (t._redboxSubscription = y.addListener('collectRedBoxExtraData', t.collectExtraData, null));
    }
  }, {
    key: "addSource",
    value: function (n, o) {
      return this._addSource(n, o, t._extraSources);
    }
  }, {
    key: "addFileSource",
    value: function (n, o) {
      return this._addSource(n, o, t._fileSources);
    }
  }, {
    key: "_addSource",
    value: function (n, o, u) {
      return t._maybeInit(), u.has(n) && console.warn("BugReporting.add* called multiple times for same key '" + n + "'"), u.set(n, o), {
        remove: function () {
          u.delete(n);
        }
      };
    }
  }, {
    key: "collectExtraData",
    value: function () {
      for (var o, u = {}, f = s(t._extraSources); !(o = f()).done;) {
        var v = o.value,
          y = (0, n.default)(v, 2),
          b = y[0],
          p = y[1];
        u[b] = p();
      }
      for (var x, S = {}, _ = s(t._fileSources); !(x = _()).done;) {
        var h = x.value,
          E = (0, n.default)(h, 2),
          D = E[0],
          k = E[1];
        S[D] = k();
      }
      return null != l.default && null != l.default.setExtraData && l.default.setExtraData(u, S), null != c.default && null != c.default.setExtraData && c.default.setExtraData(u, 'From BugReporting.js'), {
        extras: u,
        files: S
      };
    }
  }]), t;
}();
p._extraSources = new Map(), p._fileSources = new Map(), p._subscription = null, p._redboxSubscription = null, m.exports = p;
}
