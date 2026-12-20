/*!
 * module 1897
 * deps: [1,456,55,2,69,1898]
 */
export default function __module_1897__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = t(r(d[2])),
  n = r(d[3]),
  o = r(d[4]),
  f = t(r(d[5])),
  c = function (t) {
    var o = t.shouldUpdated,
      c = (0, l.default)(t, ["shouldUpdated"]),
      p = c.children;
    return u.default.createElement(n.View, c, u.default.createElement(f.default, {
      shouldUpdate: o
    }, p));
  };
c.propTypes = {
  children: o.node
};
var p = c;
e.default = p;
}
