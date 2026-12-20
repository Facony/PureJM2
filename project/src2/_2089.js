/*!
 * module 2089
 * deps: [2074]
 */
export default function __module_2089__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = r(d[0]),
  t = function () {
    function t() {}
    return t.findClosestHigherValueIndex = function (t, u, l) {
      var f = 0,
        o = t - 1,
        s = Math.floor((f + o) / 2),
        v = 0,
        h = Math.abs(l(s) - u),
        c = s,
        x = 0,
        T = 0;
      if (0 === h) return c;
      if (o < 0) throw new n.default({
        message: "The collection cannot be empty",
        type: "InvalidStateException"
      });
      for (; f <= o;) if (x = (v = l(s = Math.floor((f + o) / 2))) - u, T = Math.abs(x), x >= 0 && T < h && (h = T, c = s), u < v) o = s - 1;else {
        if (!(u > v)) return s;
        f = s + 1;
      }
      return c;
    }, t.findClosestValueToTarget = function (n, t) {
      for (var u = 0, l = n.length - 1, f = Math.floor((u + l) / 2), o = n[f], s = o + 1; u <= l && o !== s && o !== t;) o < t ? u = f : o > t && (l = f), s = o, o = n[f = Math.floor((u + l) / 2)];
      return {
        value: o,
        index: f
      };
    }, t.findValueSmallerThanTarget = function (n, t) {
      var u = n.length - 1;
      if (t >= n[u]) return {
        value: n[u],
        index: u
      };
      if (!(t < n[0])) {
        var l = this.findClosestValueToTarget(n, t),
          f = l.value,
          o = l.index;
        return f <= t ? {
          value: f,
          index: o
        } : {
          value: n[o - 1],
          index: o - 1
        };
      }
    }, t.findValueLargerThanTarget = function (n, t) {
      var u = n.length - 1;
      if (t < n[0]) return {
        value: n[0],
        index: 0
      };
      if (!(t > n[u])) {
        var l = this.findClosestValueToTarget(n, t),
          f = l.value,
          o = l.index;
        return f >= t ? {
          value: f,
          index: o
        } : {
          value: n[o + 1],
          index: o + 1
        };
      }
    }, t.findIndexOf = function (n, t) {
      for (var u = 0, l = n.length, f = 0; u < l;) if (t > n[f = l + u - 1 >> 1]) u = f + 1;else {
        if (!(t < n[f])) return f;
        l = f;
      }
      return -1;
    }, t;
  }();
e.default = t;

}
