/*!
 * module 881
 * deps: []
 */
export default function __module_881__(g,r,i,a,m,e,d) {
function n(n, t) {
  var u,
    f,
    s = n.type,
    c = n.value;
  return t && void 0 !== (f = t(n)) ? f : "word" === s || "space" === s ? c : "string" === s ? (u = n.quote || "") + c + (n.unclosed ? "" : u) : "comment" === s ? "/*" + c + (n.unclosed ? "" : "*/") : "div" === s ? (n.before || "") + c + (n.after || "") : Array.isArray(n.nodes) ? (u = o(n.nodes, t), "function" !== s ? u : c + "(" + (n.before || "") + u + (n.after || "") + (n.unclosed ? "" : ")")) : c;
}
function o(o, t) {
  var u, f;
  if (Array.isArray(o)) {
    for (u = "", f = o.length - 1; ~f; f -= 1) u = n(o[f], t) + u;
    return u;
  }
  return n(o, t);
}
m.exports = o;
}
