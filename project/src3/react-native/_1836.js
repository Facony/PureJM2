/*!
 * module 1836
 * deps: [1837,1838]
 */
export default function __module_1836__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = n.isTag;
m.exports = {
  getInnerHTML: function (n, u) {
    return n.children ? n.children.map(function (n) {
      return t(n, u);
    }).join("") : "";
  },
  getOuterHTML: t,
  getText: function t(c) {
    if (Array.isArray(c)) return c.map(t).join("");
    if (u(c)) return "br" === c.name ? "\n" : t(c.children);
    if (c.type === n.CDATA) return t(c.children);
    if (c.type === n.Text) return c.data;
    return "";
  }
};

}
