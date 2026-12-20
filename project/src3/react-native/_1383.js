/*!
 * module 1383
 * deps: []
 */
export default function __module_1383__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, n) {
  var l = 'number' == typeof t.styles.nativeBlockRet.marginBottom ? t.styles.nativeBlockRet.marginBottom : null,
    u = 'number' == typeof n.styles.nativeBlockRet.marginTop ? n.styles.nativeBlockRet.marginTop : null;
  if (null == l || null == u) return null;
  if (l < 0 && u < 0) return Math.min(l, u) - l;
  if (l < 0 || u < 0) return l + u - l;
  if (l > u) return 0;
  return u - l;
};

}
