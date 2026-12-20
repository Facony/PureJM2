/*!
 * module 578
 * deps: [2]
 */
export default function __module_578__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.initialWindowSafeAreaInsets = e.initialWindowMetrics = void 0;
var n = r(d[0]).UIManager.getViewManagerConfig('RNCSafeAreaProvider'),
  t = null != n && null != n.Constants ? n.Constants.initialWindowMetrics : null;
e.initialWindowMetrics = t;
var l = null == t ? void 0 : t.insets;
e.initialWindowSafeAreaInsets = l;
}
