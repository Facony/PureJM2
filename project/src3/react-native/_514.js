/*!
 * module 514
 * deps: [488]
 */
export default function __module_514__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var u;
  t.SUPPRESS_STATE_ACCESS_WARNING.value = !0;
  var S = n.state;
  t.SUPPRESS_STATE_ACCESS_WARNING.value = !1;
  var l = n.params;
  return S ? S.routes[null != (u = S.index) ? u : 'string' == typeof S.type && 'stack' !== S.type ? 0 : S.routes.length - 1].name : 'string' == typeof (null == l ? void 0 : l.screen) ? l.screen : void 0;
};
var t = r(d[0]);
}
