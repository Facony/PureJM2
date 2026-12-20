/*!
 * module 511
 * deps: []
 */
export default function __module_511__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var t = !1;
  if (n && (t = Object.keys(n).some(function (n) {
    return 'screens' !== n && 'initialRouteName' !== n;
  })) && (n.hasOwnProperty('screens') || n.hasOwnProperty('initialRouteName'))) throw new Error('Found invalid keys in the configuration object. See https://reactnavigation.org/docs/5.x/configuring-links/ for more details on the shape of the configuration object.');
  if (t) return [t, {
    screens: n
  }];
  return [t, n];
};

}
