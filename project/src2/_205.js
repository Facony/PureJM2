/*!
 * module 205
 * deps: [8,12,206,182,197]
 */
export default function __module_205__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  s = t(r(d[2])),
  u = r(d[3]),
  b = r(d[4]);
m.exports = function (t, l) {
  var v = {
    uiViewClassName: t,
    Commands: {},
    bubblingEventTypes: (0, n.default)({}, b.bubblingEventTypes, l.bubblingEventTypes || {}),
    directEventTypes: (0, n.default)({}, b.directEventTypes, l.directEventTypes || {}),
    validAttributes: (0, n.default)({}, b.validAttributes, l.validAttributes || {})
  };
  u.register(t, function () {
    return (0, s.default)(t, v), v;
  });
};

}
