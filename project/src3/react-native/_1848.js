/*!
 * module 1848
 * deps: []
 */
export default function __module_1848__(g,r,i,a,m,e,d) {
var t = e.getChildren = function (t) {
    return t.children;
  },
  n = e.getParent = function (t) {
    return t.parent;
  };
e.getSiblings = function (u) {
  var c = n(u);
  return c ? t(c) : [u];
}, e.getAttributeValue = function (t, n) {
  return t.attribs && t.attribs[n];
}, e.hasAttrib = function (t, n) {
  return !!t.attribs && hasOwnProperty.call(t.attribs, n);
}, e.getName = function (t) {
  return t.name;
};

}
