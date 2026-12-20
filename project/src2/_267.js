/*!
 * module 267
 * deps: []
 */
export default function __module_267__(g,r,i,a,m,e,d) {
m.exports = function (t) {
  var n = t.getForwardedRef,
    o = t.setLocalRef;
  return function (t) {
    var c = n();
    o(t), 'function' == typeof c ? c(t) : 'object' == typeof c && null != c && (c.current = t);
  };
};

}
