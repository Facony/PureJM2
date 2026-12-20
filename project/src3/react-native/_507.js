/*!
 * module 507
 * deps: []
 */
export default function __module_507__(g,r,i,a,m,e,d) {
m.exports = function (t) {
  return encodeURIComponent(t).replace(/[!'()*]/g, function (t) {
    return "%" + t.charCodeAt(0).toString(16).toUpperCase();
  });
};

}
