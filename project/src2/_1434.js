/*!
 * module 1434
 * deps: [1,58,1433,1435,2]
 */
export default function __module_1434__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function n(l) {
  return u.default.reduce(l, function (l, c, o) {
    return u.default.isPlainObject(c) ? l[o] = n(c) : f.canNormalize(o) ? l = (0, t.default)({}, l, f.normalize(o, c)) : l[o] = c, l;
  }, {});
};
var t = n(r(d[1])),
  u = n(r(d[2])),
  l = n(r(d[3])),
  f = (r(d[4]), new l.default());

}
