/*!
 * module 1743
 * deps: [1728,1727]
 */
export default function __module_1743__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  s = r(d[1]).isBOM,
  n = 10,
  o = 12,
  u = 13;
function l(l, h) {
  for (var c = h.length, f = t(l.lines, c), C = l.startLine, p = t(l.columns, c), A = l.startColumn, v = h.length > 0 ? s(h.charCodeAt(0)) : 0; v < c; v++) {
    var L = h.charCodeAt(v);
    f[v] = C, p[v] = A++, L !== n && L !== u && L !== o || (L === u && v + 1 < c && h.charCodeAt(v + 1) === n && (f[++v] = C, p[v] = A), C++, A = 1);
  }
  f[v] = C, p[v] = A, l.lines = f, l.columns = p;
}
var h = function () {
  this.lines = null, this.columns = null, this.linesAndColumnsComputed = !1;
};
h.prototype = {
  setSource: function (t, s, n, o) {
    this.source = t, this.startOffset = void 0 === s ? 0 : s, this.startLine = void 0 === n ? 1 : n, this.startColumn = void 0 === o ? 1 : o, this.linesAndColumnsComputed = !1;
  },
  ensureLinesAndColumnsComputed: function () {
    this.linesAndColumnsComputed || (l(this, this.source), this.linesAndColumnsComputed = !0);
  },
  getLocation: function (t, s) {
    return this.ensureLinesAndColumnsComputed(), {
      source: s,
      offset: this.startOffset + t,
      line: this.lines[t],
      column: this.columns[t]
    };
  },
  getLocationRange: function (t, s, n) {
    return this.ensureLinesAndColumnsComputed(), {
      source: n,
      start: {
        offset: this.startOffset + t,
        line: this.lines[t],
        column: this.columns[t]
      },
      end: {
        offset: this.startOffset + s,
        line: this.lines[s],
        column: this.columns[s]
      }
    };
  }
}, m.exports = h;
}
