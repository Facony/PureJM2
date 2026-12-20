/*!
 * module 294
 * deps: [12,13,25,26,3]
 */
export default function __module_294__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  s = r(d[3]);
function l(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = u(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var s = 0;
    return function () {
      return s >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[s++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function u(t, n) {
  if (t) {
    if ("string" == typeof t) return c(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? c(t, n) : void 0;
  }
}
function c(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, s = new Array(n); o < n; o++) s[o] = t[o];
  return s;
}
var h = r(d[4]),
  f = function () {
    function u() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
        viewAreaCoveragePercentThreshold: 0
      };
      o(this, u), this._hasInteracted = !1, this._timers = new Set(), this._viewableIndices = [], this._viewableItems = new Map(), this._config = t;
    }
    return s(u, [{
      key: "dispose",
      value: function () {
        this._timers.forEach(clearTimeout);
      }
    }, {
      key: "computeViewableItems",
      value: function (t, n, o, s, l) {
        var u = this._config,
          c = u.itemVisiblePercentThreshold,
          f = u.viewAreaCoveragePercentThreshold,
          b = null != f,
          y = b ? f : c;
        h(null != y && null != c != (null != f), 'Must set exactly one of itemVisiblePercentThreshold or viewAreaCoveragePercentThreshold');
        var w = [];
        if (0 === t) return w;
        var _ = -1,
          p = l || {
            first: 0,
            last: t - 1
          },
          I = p.first,
          A = p.last;
        if (A >= t) return console.warn('Invalid render range computing viewability ' + JSON.stringify({
          renderRange: l,
          itemCount: t
        })), [];
        for (var S = I; S <= A; S++) {
          var T = s(S);
          if (T) {
            var k = T.offset - n,
              V = k + T.length;
            if (k < o && V > 0) _ = S, v(b, y, k, V, o, T.length) && w.push(S);else if (_ >= 0) break;
          }
        }
        return w;
      }
    }, {
      key: "onUpdate",
      value: function (t, n, o, s, l, u, c) {
        var h = this;
        if ((!this._config.waitForInteraction || this._hasInteracted) && 0 !== t && s(0)) {
          var f = [];
          if (t && (f = this.computeViewableItems(t, n, o, s, c)), this._viewableIndices.length !== f.length || !this._viewableIndices.every(function (t, n) {
            return t === f[n];
          })) if (this._viewableIndices = f, this._config.minimumViewTime) {
            var v = setTimeout(function () {
              h._timers.delete(v), h._onUpdateSync(f, u, l);
            }, this._config.minimumViewTime);
            this._timers.add(v);
          } else this._onUpdateSync(f, u, l);
        }
      }
    }, {
      key: "resetViewableIndices",
      value: function () {
        this._viewableIndices = [];
      }
    }, {
      key: "recordInteraction",
      value: function () {
        this._hasInteracted = !0;
      }
    }, {
      key: "_onUpdateSync",
      value: function (o, s, u) {
        var c = this;
        o = o.filter(function (t) {
          return c._viewableIndices.includes(t);
        });
        for (var h, f = this._viewableItems, v = new Map(o.map(function (t) {
            var n = u(t, !0);
            return [n.key, n];
          })), b = [], y = l(v); !(h = y()).done;) {
          var w = h.value,
            _ = n(w, 2),
            p = _[0],
            I = _[1];
          f.has(p) || b.push(I);
        }
        for (var A, S = l(f); !(A = S()).done;) {
          var T = A.value,
            k = n(T, 2),
            V = k[0],
            M = k[1];
          v.has(V) || b.push(t({}, M, {
            isViewable: !1
          }));
        }
        b.length > 0 && (this._viewableItems = v, s({
          viewableItems: Array.from(v.values()),
          changed: b,
          viewabilityConfig: this._config
        }));
      }
    }]), u;
  }();
function v(t, n, o, s, l, u) {
  if (y(o, s, l)) return !0;
  var c = b(o, s, l);
  return 100 * (t ? c / l : c / u) >= n;
}
function b(t, n, o) {
  var s = Math.min(n, o) - Math.max(t, 0);
  return Math.max(0, s);
}
function y(t, n, o) {
  return t >= 0 && n <= o && n > t;
}
m.exports = f;
}
