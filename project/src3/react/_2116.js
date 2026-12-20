/*!
 * module 2116
 * deps: [1,58,55,2117]
 */
export default function __module_2116__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var f = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  n = u.default.forwardRef(function (t, n) {
    return u.default.createElement(l.default, (0, f.default)({}, t, {
      ref: n
    }));
  });
n.defaultProps = {
  styleAttr: 'Normal',
  indeterminate: !0,
  animating: !0
};
var o = n;
e.default = o;
}
