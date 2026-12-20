/*!
 * module 1690
 * deps: []
 */
export default function __module_1690__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (l) {
  var x = l.viewBox,
    u = l.preserveAspectRatio;
  if (!x) return null;
  var o = (Array.isArray(x) ? x : x.trim().split(M)).map(Number);
  if (4 !== o.length || o.some(isNaN)) return console.warn('Invalid `viewBox` prop:' + x), null;
  var v = u ? u.trim().split(M) : [],
    s = v[0],
    c = v[1];
  return {
    minX: o[0],
    minY: o[1],
    vbWidth: o[2],
    vbHeight: o[3],
    align: t[s] || 'xMidYMid',
    meetOrSlice: n[c] || 0
  };
}, e.alignEnum = e.meetOrSliceTypes = void 0;
var n = {
  meet: 0,
  slice: 1,
  none: 2
};
e.meetOrSliceTypes = n;
var t = ['xMinYMin', 'xMidYMin', 'xMaxYMin', 'xMinYMid', 'xMidYMid', 'xMaxYMid', 'xMinYMax', 'xMidYMax', 'xMaxYMax', 'none'].reduce(function (n, t) {
  return n[t] = t, n;
}, {});
e.alignEnum = t;
var M = /\s+/;
}
