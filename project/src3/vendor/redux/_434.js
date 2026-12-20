/*!
 * module 434
 * deps: [413,435]
 */
export default function __module_434__(g,r,i,a,m,e,d) {
"use strict";

e.__esModule = !0, e.createDispatchHook = c, e.useDispatch = void 0;
var t = r(d[0]),
  o = r(d[1]);
function c(c) {
  void 0 === c && (c = t.ReactReduxContext);
  var u = c === t.ReactReduxContext ? o.useStore : (0, o.createStoreHook)(c);
  return function () {
    return u().dispatch;
  };
}
var u = c();
e.useDispatch = u;
}
