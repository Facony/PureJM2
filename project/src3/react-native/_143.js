/*!
 * module 143
 * deps: [144,134,146]
 */
export default function __module_143__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  f = r(d[2]);
m.exports = function (s) {
  return 'string' == typeof s ? {
    string: s
  } : s instanceof n ? {
    blob: s.data
  } : s instanceof f ? {
    formData: s.getParts()
  } : s instanceof ArrayBuffer || ArrayBuffer.isView(s) ? {
    base64: t(s)
  } : s;
};

}
