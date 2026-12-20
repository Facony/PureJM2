/*!
 * module 1163
 * deps: []
 */
export default function __module_1163__(g,r,i,a,m,e,d) {
m.exports = 'function' == typeof Object.is ? Object.is : function (t, n) {
  return t === n ? 0 !== t || 1 / t == 1 / n : t != t && n != n;
};

}
