/*!
 * module 410
 * deps: [1,411,417,413,422,434,437,435,415,438,423]
 */
export default function __module_410__(g,r,i,a,m,e,d) {
var t = r(d[0]);
e.__esModule = !0;
var o = t(r(d[1]));
e.Provider = o.default;
var c = t(r(d[2]));
e.connectAdvanced = c.default;
var s = r(d[3]);
e.ReactReduxContext = s.ReactReduxContext;
var u = t(r(d[4]));
e.connect = u.default;
var l = r(d[5]);
e.useDispatch = l.useDispatch, e.createDispatchHook = l.createDispatchHook;
var v = r(d[6]);
e.useSelector = v.useSelector, e.createSelectorHook = v.createSelectorHook;
var n = r(d[7]);
e.useStore = n.useStore, e.createStoreHook = n.createStoreHook;
var h = r(d[8]),
  S = r(d[9]);
e.batch = S.unstable_batchedUpdates;
var k = t(r(d[10]));
e.shallowEqual = k.default, (0, h.setBatch)(S.unstable_batchedUpdates);

}
