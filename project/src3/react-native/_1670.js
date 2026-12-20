/*!
 * module 1670
 * deps: [1,1671,1673,1672]
 */
export default function __module_1670__(g,r,i,a,m,e,d) {
var l = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (l, o, c) {
  var p = o.fill,
    s = o.fillRule,
    v = o.fillOpacity;
  null != p && (c.push('fill'), l.fill = p || 'number' == typeof p ? (0, u.default)(p) : t);
  null != v && (c.push('fillOpacity'), l.fillOpacity = (0, f.default)(v));
  null != s && (c.push('fillRule'), l.fillRule = s && 0 === n[s] ? 0 : 1);
};
var u = l(r(d[1])),
  f = l(r(d[2])),
  n = {
    evenodd: 0,
    nonzero: 1
  },
  t = r(d[3]).colorNames.black;

}
