/*!
 * module 124
 * deps: [117,125]
 */
export default function __module_124__(g,r,i,a,m,e,d) {
if (!g.RN$Bridgeless) {
  var l = r(d[0]).polyfillGlobal,
    t = function (t) {
      l(t, function () {
        return r(d[1])[t];
      });
    };
  t('setTimeout'), t('setInterval'), t('setImmediate'), t('clearTimeout'), t('clearInterval'), t('clearImmediate'), t('requestAnimationFrame'), t('cancelAnimationFrame'), t('requestIdleCallback'), t('cancelIdleCallback');
}

}
