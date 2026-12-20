/*!
 * module 364
 * deps: [8,12,137,365,327,55,3,366,368,86]
 */
export default function __module_364__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  c = t(r(d[3])),
  l = r(d[4]),
  p = r(d[5]),
  u = r(d[6]);
r(d[7]), m.exports = function (t, s, f, _, v, T, x, E) {
  u(f, 'Expect to have a valid rootTag, instead got ', f);
  var h = p.createElement(c.default.Provider, {
    value: null != x ? x : o.default
  }, p.createElement(l, {
    rootTag: f,
    fabric: v,
    showArchitectureIndicator: T,
    WrapperComponent: _,
    internal_excludeLogBox: E
  }, p.createElement(t, (0, n.default)({}, s, {
    rootTag: f
  }))));
  o.default.startTimespan('renderApplication_React_render'), v ? r(d[8]).render(h, f) : r(d[9]).render(h, f), o.default.stopTimespan('renderApplication_React_render');
};

}
